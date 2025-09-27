// Agent 2: 고민 분석 및 질문 생성가 (Concern Analyzer & Question Generator)

import { 
  Agent2Input, 
  Agent2Output, 
  BaseAgent,
  GeminiRequest 
} from '@/types/agents';
import { DialogueHistory, QuestionResponse } from '@/types/saju';
import { logger } from '@/utils/logger';
import { geminiService } from '@/utils/gemini';

export class ConcernAnalyzer implements BaseAgent<Agent2Input, Agent2Output> {
  name = 'Agent 2: Concern Analyzer & Question Generator';
  private maxQuestions = 3;

  async process(input: Agent2Input, transactionId: string): Promise<Agent2Output> {
    logger.logInput(transactionId, this.name, input);

    try {
      // 초기 고민이 있는 경우 (첫 번째 호출)
      if (!input.previousAnswers || input.previousAnswers.length === 0) {
        return await this.analyzeInitialConcern(input, transactionId);
      }
      
      // 이전 답변이 있는 경우 (후속 질문 생성)
      return await this.generateFollowUpQuestion(input, transactionId);

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error in concern analysis';
      logger.logError(transactionId, this.name, errorMessage, { error });
      
      return {
        dialogueHistory: {
          initialConcern: input.initialConcern,
          questions: [],
          expertType: input.expertType
        },
        isComplete: true,
        shouldProceedDirectly: true
      };
    }
  }

  private async analyzeInitialConcern(input: Agent2Input, transactionId: string): Promise<Agent2Output> {
    logger.logExecution(transactionId, this.name, 'Analyzing initial concern and saju data correlation');

    const prompt = this.createInitialAnalysisPrompt(input);
    const geminiRequest: GeminiRequest = {
      prompt,
      temperature: 0.7,
      maxTokens: 1024
    };

    const response = await geminiService.generateContent(geminiRequest, transactionId, this.name);
    
    if (!response.success) {
      throw new Error(response.error || 'Failed to analyze initial concern');
    }

    // AI 응답 파싱
    const analysis = this.parseInitialAnalysis(response.text);
    
    const dialogueHistory: DialogueHistory = {
      initialConcern: input.initialConcern,
      questions: [],
      expertType: input.expertType
    };

    const output: Agent2Output = {
      dialogueHistory,
      nextQuestion: analysis.shouldAskQuestions ? analysis.firstQuestion : undefined,
      isComplete: !analysis.shouldAskQuestions,
      shouldProceedDirectly: !analysis.shouldAskQuestions
    };

    logger.logOutput(transactionId, this.name, output);
    return output;
  }

  private async generateFollowUpQuestion(input: Agent2Input, transactionId: string): Promise<Agent2Output> {
    logger.logExecution(transactionId, this.name, 'Generating follow-up question based on previous answers');

    const currentQuestionCount = input.previousAnswers?.length || 0;
    
    // 최대 질문 수에 도달한 경우
    if (currentQuestionCount >= this.maxQuestions) {
      const dialogueHistory: DialogueHistory = {
        initialConcern: input.initialConcern,
        questions: this.buildQuestionHistory(input.previousAnswers || []),
        expertType: input.expertType
      };

      return {
        dialogueHistory,
        isComplete: true
      };
    }

    const prompt = this.createFollowUpPrompt(input);
    const geminiRequest: GeminiRequest = {
      prompt,
      temperature: 0.7,
      maxTokens: 512
    };

    const response = await geminiService.generateContent(geminiRequest, transactionId, this.name);
    
    if (!response.success) {
      throw new Error(response.error || 'Failed to generate follow-up question');
    }

    const nextQuestion = this.parseFollowUpQuestion(response.text);
    const dialogueHistory: DialogueHistory = {
      initialConcern: input.initialConcern,
      questions: this.buildQuestionHistory(input.previousAnswers || []),
      expertType: input.expertType
    };

    const output: Agent2Output = {
      dialogueHistory,
      nextQuestion,
      isComplete: false
    };

    logger.logOutput(transactionId, this.name, output);
    return output;
  }

  private createInitialAnalysisPrompt(input: Agent2Input): string {
    return `
당신은 한국의 전문 사주 상담사입니다. 사용자의 고민과 사주 정보를 분석하여 상담 방향을 결정해야 합니다.

**사용자 정보:**
- 전문 분야: ${input.expertType}
- 사용자 고민: "${input.initialConcern}"

**사주 데이터:**
- 사주팔자: ${JSON.stringify(input.sajuData.bazi)}
- 일간: ${input.sajuData.dayMaster}
- 신강/신약: ${input.sajuData.strength}
- 오행 분포: ${JSON.stringify(input.sajuData.fiveElements)}

**임무:**
1. 사용자의 고민과 사주 데이터의 연관성을 분석하세요.
2. 더 깊이 있는 상담을 위해 추가 질문이 필요한지 판단하세요.
3. 추가 질문이 필요하다면 첫 번째 질문을 생성하세요.

**응답 형식:**
{
  "shouldAskQuestions": true/false,
  "reason": "판단 근거",
  "firstQuestion": "첫 번째 질문 (필요한 경우만)"
}

JSON 형식으로만 응답하세요.
`;
  }

  private createFollowUpPrompt(input: Agent2Input): string {
    const previousQA = input.previousAnswers?.map((answer, index) => 
      `Q${index + 1}: [이전 질문]\nA${index + 1}: ${answer}`
    ).join('\n\n') || '';

    return `
당신은 한국의 전문 사주 상담사입니다. 이전 질문과 답변을 바탕으로 다음 질문을 생성하세요.

**사용자 정보:**
- 전문 분야: ${input.expertType}
- 초기 고민: "${input.initialConcern}"

**이전 질문과 답변:**
${previousQA}

**사주 데이터:**
- 일간: ${input.sajuData.dayMaster}
- 신강/신약: ${input.sajuData.strength}

**임무:**
이전 답변을 바탕으로 ${input.expertType} 분야에서 더 구체적이고 개인화된 상담을 위한 다음 질문을 생성하세요.
질문은 사주와 연관되어야 하며, 사용자의 상황을 더 깊이 이해할 수 있어야 합니다.

**응답 형식:**
다음 질문만 간단히 작성하세요. 추가 설명은 불필요합니다.
`;
  }

  private parseInitialAnalysis(response: string): { shouldAskQuestions: boolean; firstQuestion?: string } {
    try {
      const parsed = JSON.parse(response);
      return {
        shouldAskQuestions: parsed.shouldAskQuestions,
        firstQuestion: parsed.firstQuestion
      };
    } catch {
      logger.logError('', this.name, 'Failed to parse initial analysis response', { response });
      // 파싱 실패 시 기본값으로 질문하지 않음
      return { shouldAskQuestions: false };
    }
  }

  private parseFollowUpQuestion(response: string): string {
    // 응답에서 질문 부분만 추출
    return response.trim().replace(/^질문\s*:\s*/, '').replace(/^Q\d+\s*:\s*/, '');
  }

  private buildQuestionHistory(previousAnswers: string[]): QuestionResponse[] {
    return previousAnswers.map((answer, index) => ({
      question: `질문 ${index + 1}`, // 실제로는 이전에 생성된 질문을 저장해야 함
      answer,
      timestamp: new Date()
    }));
  }
}

export const concernAnalyzer = new ConcernAnalyzer();
