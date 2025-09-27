// Agent 4: 채팅 상담가 (Conversational Counselor)

import { 
  Agent4Input, 
  Agent4Output, 
  BaseAgent,
  GeminiRequest 
} from '@/types/agents';
import { logger } from '@/utils/logger';
import { geminiService } from '@/utils/gemini';
import { enhanceSajuReport } from '@/utils/saju-translator';

export class ChatCounselor implements BaseAgent<Agent4Input, Agent4Output> {
  name = 'Agent 4: Conversational Counselor';

  async process(input: Agent4Input, transactionId: string): Promise<Agent4Output> {
    logger.logInput(transactionId, this.name, input);

    try {
      logger.logExecution(transactionId, this.name, 'Processing chat consultation request');

      const prompt = this.createChatPrompt(input);
      const geminiRequest: GeminiRequest = {
        prompt,
        temperature: 0.8,
        maxTokens: 1500
      };

      const response = await geminiService.generateContent(geminiRequest, transactionId, this.name);
      
      if (!response.success) {
        throw new Error(response.error || 'Failed to generate chat response');
      }

      // 응답과 추천 질문 파싱
      const parsedResponse = this.parseResponse(response.text);
      
      // 사주 한자에 한글 풀이 추가
      const enhancedResponse = enhanceSajuReport(parsedResponse.answer);

      const output: Agent4Output = {
        response: enhancedResponse,
        suggestedQuestions: parsedResponse.suggestedQuestions,
        success: true
      };

      logger.logOutput(transactionId, this.name, output);
      return output;

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error in chat counseling';
      logger.logError(transactionId, this.name, errorMessage, { error });
      
      return {
        response: '죄송합니다. 일시적인 오류가 발생했습니다. 다시 질문해 주세요.',
        suggestedQuestions: [
          '사주에서 가장 중요한 포인트는 무엇인가요?',
          '현재 상황에서 가장 주의해야 할 점은?',
          '앞으로의 전망은 어떻게 되나요?'
        ],
        success: false,
        error: errorMessage
      };
    }
  }

  private createChatPrompt(input: Agent4Input): string {
    const chatHistory = this.formatChatHistory(input.chatHistory);
    const sajuSummary = this.createSajuSummary(input.sajuData);
    const reportSummary = this.extractReportKey(input.finalReport);

    return `
당신은 한국의 전문 사주 상담사입니다. 이미 상세한 사주 분석을 완료했으며, 이제 사용자의 추가 질문에 답변하는 단계입니다.

**사용자 사주 요약:**
${sajuSummary}

**이전 상담 결과 요약:**
${reportSummary}

**대화 기록:**
${chatHistory}

**현재 사용자 질문:**
"${input.currentQuestion}"

**임무:**
1. 사용자의 질문에 대해 이전 상담 내용과 일관성 있는 답변을 제공하세요.
2. 사주 이론에 근거하되, 쉽고 친근하게 설명하세요.
3. 사용자가 추가로 궁금해할 만한 질문 3개를 제안하세요.

**응답 형식:**
답변: [사용자 질문에 대한 구체적이고 도움이 되는 답변]

추천질문:
1. [첫 번째 추천 질문]
2. [두 번째 추천 질문] 
3. [세 번째 추천 질문]

**작성 지침:**
- 따뜻하고 공감적인 톤으로 작성
- 구체적이고 실용적인 조언 포함
- 사주 전문 용어는 쉽게 풀어서 설명
- 희망적이면서도 현실적인 관점 유지
- **답변은 반드시 400자 이내로 간결하게 작성**
- 추천 질문은 현재 맥락과 관련된 것으로 구성

위 형식에 맞춰 답변해 주세요.`;
  }

  private formatChatHistory(chatHistory: Array<{message: string; isUser: boolean; timestamp: Date}>): string {
    if (!chatHistory || chatHistory.length === 0) {
      return '(이전 대화 없음)';
    }

    return chatHistory
      .slice(-5) // 최근 5개 대화만 포함
      .map(chat => `${chat.isUser ? '사용자' : '상담사'}: ${chat.message}`)
      .join('\n');
  }

  private createSajuSummary(sajuData: {dayMaster: string; strength: string; bazi: {year: {stem: string; branch: string}; month: {stem: string; branch: string}; day: {stem: string; branch: string}; hour: {stem: string; branch: string}}; fiveElements: {wood: number; fire: number; earth: number; metal: number; water: number}}): string {
    return `
- 일간: ${sajuData.dayMaster} (${sajuData.strength})
- 사주: ${sajuData.bazi.year.stem}${sajuData.bazi.year.branch} ${sajuData.bazi.month.stem}${sajuData.bazi.month.branch} ${sajuData.bazi.day.stem}${sajuData.bazi.day.branch} ${sajuData.bazi.hour.stem}${sajuData.bazi.hour.branch}
- 오행 분포: 목${sajuData.fiveElements.wood} 화${sajuData.fiveElements.fire} 토${sajuData.fiveElements.earth} 금${sajuData.fiveElements.metal} 수${sajuData.fiveElements.water}`;
  }

  private extractReportKey(finalReport: string): string {
    // 리포트에서 핵심 내용만 추출 (처음 500자 정도)
    const lines = finalReport.split('\n').filter(line => line.trim());
    const keyLines = lines.slice(0, 10).join('\n');
    
    if (keyLines.length > 500) {
      return keyLines.substring(0, 500) + '...';
    }
    
    return keyLines;
  }

  private parseResponse(response: string): { answer: string; suggestedQuestions: string[] } {
    const lines = response.split('\n');
    let answer = '';
    const suggestedQuestions: string[] = [];
    let currentSection = '';

    for (const line of lines) {
      const trimmedLine = line.trim();
      
      if (trimmedLine.startsWith('답변:')) {
        currentSection = 'answer';
        answer = trimmedLine.replace('답변:', '').trim();
        continue;
      }
      
      if (trimmedLine.includes('추천질문') || trimmedLine.includes('추천 질문')) {
        currentSection = 'questions';
        continue;
      }
      
      if (currentSection === 'answer' && trimmedLine) {
        answer += (answer ? '\n' : '') + trimmedLine;
      }
      
      if (currentSection === 'questions' && trimmedLine) {
        // 숫자나 불릿 포인트 제거하고 질문만 추출
        const question = trimmedLine
          .replace(/^\d+\.\s*/, '')
          .replace(/^[-•]\s*/, '')
          .trim();
        
        if (question && suggestedQuestions.length < 3) {
          suggestedQuestions.push(question);
        }
      }
    }

    // 기본 추천 질문 (파싱 실패 시)
    if (suggestedQuestions.length === 0) {
      suggestedQuestions.push(
        '이 상황에서 가장 중요한 것은 무엇인가요?',
        '앞으로 어떤 점을 조심해야 할까요?',
        '좋은 기회는 언제 올까요?'
      );
    }

    return {
      answer: answer || '죄송합니다. 답변을 생성하는 중 오류가 발생했습니다.',
      suggestedQuestions: suggestedQuestions.slice(0, 3)
    };
  }
}

export const chatCounselor = new ChatCounselor();
