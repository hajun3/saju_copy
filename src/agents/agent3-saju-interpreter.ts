// Agent 3: 전문 사주 해설가 (Specialized Saju Interpreter)

import { 
  Agent3Input, 
  Agent3Output, 
  BaseAgent,
  GeminiRequest 
} from '@/types/agents';
import { ExpertType, SajuAnalysisData, DialogueHistory } from '@/types/saju';
import { logger } from '@/utils/logger';
import { geminiService } from '@/utils/gemini';
import { enhanceSajuReport } from '@/utils/saju-translator';

export class SajuInterpreter implements BaseAgent<Agent3Input, Agent3Output> {
  name = 'Agent 3: Specialized Saju Interpreter';

  async process(input: Agent3Input, transactionId: string): Promise<Agent3Output> {
    logger.logInput(transactionId, this.name, input);

    try {
      logger.logExecution(transactionId, this.name, `Generating specialized report for ${input.expertType}`);

      const prompt = this.createSpecializedPrompt(input);
      const geminiRequest: GeminiRequest = {
        prompt,
        temperature: 0.8,
        maxTokens: 3000
      };

      const response = await geminiService.generateContent(geminiRequest, transactionId, this.name);
      
      if (!response.success) {
        throw new Error(response.error || 'Failed to generate saju interpretation');
      }

      // 사주 한자에 한글 풀이 추가
      const enhancedReport = enhanceSajuReport(response.text);
      
      const output: Agent3Output = {
        finalReport: enhancedReport,
        success: true
      };

      logger.logOutput(transactionId, this.name, output);
      return output;

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error in saju interpretation';
      logger.logError(transactionId, this.name, errorMessage, { error });
      
      return {
        finalReport: '',
        success: false,
        error: errorMessage
      };
    }
  }

  private createSpecializedPrompt(input: Agent3Input): string {
    const basePrompt = this.getExpertPrompt(input.expertType);
    const sajuInfo = this.formatSajuInfo(input.sajuData);
    const dialogueInfo = this.formatDialogueInfo(input.dialogueHistory);

    return `${basePrompt}

**사용자 사주 정보:**
${sajuInfo}

**상담 내용:**
${dialogueInfo}

**임무:**
위의 사주 정보와 상담 내용을 종합하여 ${input.expertType} 전문가로서 상세한 분석 리포트를 작성하세요.

**리포트 구성:**
1. **고민에 대한 직접 답변** - 사용자의 구체적 고민에 대한 명확한 해답
2. **핵심 조언** - ${input.expertType} 관점에서 실행 가능한 구체적 방법
3. **주의할 점** - 조심해야 할 부분과 대처 방법
4. **좋은 시기** - 언제가 가장 유리한지 구체적 시기 제시

**작성 지침:**
- 반드시 사주 명리학 이론에 근거한 답변 (일간, 오행, 십신, 대운 등 활용)
- 사주 분석 → 전문가적 조언 순서로 구성
- 명리학적 근거를 제시한 후 구체적 실행 방안 제시
- 사주 용어를 사용하되 쉽게 풀어서 설명
- 간결하고 전문적으로 작성 (총 600-1000자 내외)
- 예: "일간 壬수가 신약하여..." → "따라서 이런 방법으로..."

리포트를 작성해 주세요.`;
  }

  private getExpertPrompt(expertType: ExpertType): string {
    const prompts = {
      '재물운': `
당신은 한국 최고의 '재물운 전문' 사주 명리학자입니다. 
30년간 수많은 사람들의 재물운을 상담해온 전문가로서, 사주를 통해 다음을 정확히 분석할 수 있습니다:

**전문 분야:**
- 재물 획득 시기와 방법 분석
- 투자와 사업 운세 판단  
- 직업을 통한 수입 전망
- 부동산, 주식 등 재테크 적성
- 금전 관리 능력과 주의사항
- 재물과 관련된 인간관계 분석

**분석 관점:**
- 재성(정재/편재)의 강약과 위치 분석으로 재물 획득 능력 판단
- 식상생재(食傷生財) 구조로 재물 창출 방법 제시
- 비겫탈재(比劫奪財) 여부로 재물 손실 위험 예측
- 대운 흐름에 따른 재물운 상승/하락 시기 정확히 제시
- 일간 강약에 따른 재물 관리 능력과 투자 성향 분석`,

      '직업운': `
당신은 한국 최고의 '직업운 전문' 사주 명리학자입니다.
30년간 수많은 사람들의 직업과 커리어를 상담해온 전문가로서, 사주를 통해 다음을 정확히 분석할 수 있습니다:

**전문 분야:**
- 적성과 재능에 맞는 직업 분야
- 승진과 이직 시기 분석
- 사업가 vs 직장인 적성 판단
- 리더십과 조직 적응력
- 전문직 vs 일반직 적합성
- 직장에서의 인간관계와 협업 능력

**분석 관점:**
- 관성(정관/편관) 분석으로 직장 적응력과 승진 가능성 판단
- 인수(정인/편인)로 학습 능력과 전문성 발달 정도 파악
- 식상(식신/상관)으로 창의성과 표현력, 사업 적성 분석
- 일간 강약에 따른 리더십 vs 보조 역할 적성 구분
- 대운 변화로 직업 전환 시기와 승진 타이밍 예측
- 십신 조합으로 최적 직업군과 업무 스타일 제시`,

      '연애운': `
당신은 한국 최고의 '연애운 전문' 사주 명리학자입니다.
30년간 수많은 사람들의 연애와 결혼을 상담해온 전문가로서, 사주를 통해 다음을 정확히 분석할 수 있습니다:

**전문 분야:**
- 연애 스타일과 이상형 분석
- 만남과 결혼 시기 예측
- 연인과의 궁합과 상성
- 연애에서의 장점과 주의점
- 결혼 후 가정생활 전망
- 이성과의 소통 방식

**분석 관점:**
- 배우자궁(일지)의 특성과 영향
- 관성과 재성의 연애운 작용
- 도화와 홍염의 이성운
- 합충형파의 인간관계 영향
- 대운에서의 연애운 흐름
- 성격과 감정 표현 방식`,

      '건강운': `
당신은 한국 최고의 '건강운 전문' 사주 명리학자입니다.
30년간 수많은 사람들의 건강과 체질을 상담해온 전문가로서, 사주를 통해 다음을 정확히 분석할 수 있습니다:

**전문 분야:**
- 타고난 체질과 건강 특성
- 취약한 신체 부위와 질병 경향
- 건강 관리 방법과 시기
- 스트레스와 정신건강 관리
- 운동과 식습관 조언
- 건강 위험 시기 예측

**분석 관점:**
- 오행의 균형과 편중
- 일간의 강약과 체력
- 식상과 소화기능
- 관살과 스트레스 정도
- 인수와 면역력
- 대운에서의 건강운 변화`,

      '학업운': `
당신은 한국 최고의 '학업운 전문' 사주 명리학자입니다.
30년간 수많은 학생들과 학부모를 상담해온 전문가로서, 사주를 통해 다음을 정확히 분석할 수 있습니다:

**전문 분야:**
- 학습 능력과 집중력 분석
- 적성에 맞는 학과와 진로
- 시험운과 성적 향상 시기
- 학습 방법과 환경 조언
- 진학과 유학 적합성
- 학업 스트레스 관리 방법

**분석 관점:**
- 인수(정인/편인)의 학습 능력
- 식상의 창의성과 표현력
- 관성의 규칙성과 성실성
- 일간 강약에 따른 학습 스타일
- 대운에서의 학업운 흐름
- 십신을 통한 학습 성향 분석`,

      '풍수지리': `
당신은 한국 최고의 '풍수지리 전문' 사주 명리학자입니다.
30년간 사주와 풍수를 결합한 공간 분석을 해온 전문가로서, 개인의 사주에 맞는 최적의 공간과 방위를 분석할 수 있습니다:

**전문 분야:**
- 개인 사주에 맞는 주거지 방위와 위치
- 사무실, 매장 등 사업 공간의 기운 분석
- 침실, 서재 등 개인 공간 배치 조언
- 이사 시기와 방향 선택 가이드
- 인테리어 색상과 소재 추천
- 공간의 나쁜 기운 해소 방법

**분석 관점:**
- 일간 오행에 따른 유리한 방위와 색상 분석
- 용신(用神)을 활용한 공간 에너지 보완 방법
- 대운 변화에 따른 이사 및 공간 변경 시기 제시
- 십신 배치를 통한 가족 구성원별 최적 공간 배치
- 오행 상생상극을 활용한 공간 조화 방법
- 사주의 약점을 보완하는 풍수 인테리어 솔루션`
    };

    return prompts[expertType];
  }

  private formatSajuInfo(sajuData: SajuAnalysisData): string {
    return `
**사주팔자:**
- 년주: ${sajuData.bazi.year.stem}${sajuData.bazi.year.branch}
- 월주: ${sajuData.bazi.month.stem}${sajuData.bazi.month.branch}  
- 일주: ${sajuData.bazi.day.stem}${sajuData.bazi.day.branch}
- 시주: ${sajuData.bazi.hour.stem}${sajuData.bazi.hour.branch}

**기본 정보:**
- 일간: ${sajuData.dayMaster}
- 신강/신약: ${sajuData.strength}

**오행 분포:**
- 목: ${sajuData.fiveElements.wood}개
- 화: ${sajuData.fiveElements.fire}개  
- 토: ${sajuData.fiveElements.earth}개
- 금: ${sajuData.fiveElements.metal}개
- 수: ${sajuData.fiveElements.water}개

**주요 합충형파:** ${sajuData.keyInteractions.join(', ') || '없음'}

**대운 정보:** ${sajuData.daeun.slice(0, 3).map((d) => `${d.age}세 ${d.stem}${d.branch}`).join(', ')}`;
  }

  private formatDialogueInfo(dialogueHistory: DialogueHistory): string {
    let info = `**초기 고민:** ${dialogueHistory.initialConcern}\n`;
    
    if (dialogueHistory.questions && dialogueHistory.questions.length > 0) {
      info += '\n**추가 질의응답:**\n';
      dialogueHistory.questions.forEach((qa, index: number) => {
        info += `${index + 1}. Q: ${qa.question}\n   A: ${qa.answer}\n`;
      });
    }
    
    return info;
  }
}

export const sajuInterpreter = new SajuInterpreter();
