// Agent 1: 사주 데이터 분석가 (Saju Data Analyzer)

import { Solar } from 'lunar-typescript';
import { 
  Agent1Input, 
  Agent1Output, 
  BaseAgent 
} from '@/types/agents';
import { 
  SajuAnalysisData, 
  Bazi, 
  FiveElements, 
  TenGods, 
  DaeunPeriod 
} from '@/types/saju';
import { logger } from '@/utils/logger';

export class SajuDataAnalyzer implements BaseAgent<Agent1Input, Agent1Output> {
  name = 'Agent 1: Saju Data Analyzer';

  async process(input: Agent1Input, transactionId: string): Promise<Agent1Output> {
    logger.logInput(transactionId, this.name, input);

    try {
      logger.logExecution(transactionId, this.name, 'Converting date to lunar calendar');
      
      // 양력을 음력으로 변환
      const solar = Solar.fromDate(input.birthDate);
      const lunar = solar.getLunar();
      
      logger.logExecution(transactionId, this.name, 'Calculating Bazi (Four Pillars)', {
        solarDate: solar.toString(),
        lunarDate: lunar.toString()
      });

      // 사주팔자 계산
      const bazi = this.calculateBazi(lunar);
      
      // 일간 추출
      const dayMaster = bazi.day.stem;
      
      logger.logExecution(transactionId, this.name, 'Analyzing Five Elements and Ten Gods');
      
      // 오행 분석
      const fiveElements = this.analyzeFiveElements(bazi);
      
      // 일간의 강약 판단
      const strength = this.analyzeDayMasterStrength(bazi, fiveElements);
      
      // 십신 분석
      const tenGods = this.analyzeTenGods(bazi, dayMaster);
      
      // 대운 계산
      const daeun = this.calculateDaeun(lunar, bazi);
      
      // 주요 합충형파 관계 분석
      const keyInteractions = this.analyzeKeyInteractions(bazi);

      const sajuData: SajuAnalysisData = {
        bazi,
        dayMaster,
        strength,
        fiveElements,
        tenGods,
        daeun,
        keyInteractions
      };

      const output: Agent1Output = {
        sajuData,
        success: true
      };

      logger.logOutput(transactionId, this.name, output);
      return output;

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error in saju analysis';
      logger.logError(transactionId, this.name, errorMessage, { error });
      
      return {
        sajuData: {} as SajuAnalysisData,
        success: false,
        error: errorMessage
      };
    }
  }

  private calculateBazi(lunar: ReturnType<Solar['getLunar']>): Bazi {
    // lunar-typescript를 사용하여 사주팔자 계산
    const eightChar = lunar.getEightChar();
    
    return {
      year: {
        stem: eightChar.getYear(),
        branch: eightChar.getYearZhi()
      },
      month: {
        stem: eightChar.getMonth(),
        branch: eightChar.getMonthZhi()
      },
      day: {
        stem: eightChar.getDay(),
        branch: eightChar.getDayZhi()
      },
      hour: {
        stem: eightChar.getTime(),
        branch: eightChar.getTimeZhi()
      }
    };
  }

  private analyzeFiveElements(bazi: Bazi): FiveElements {
    const elements = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
    
    // 천간과 지지의 오행 매핑
    const stemElements: { [key: string]: keyof FiveElements } = {
      '甲': 'wood', '乙': 'wood',
      '丙': 'fire', '丁': 'fire',
      '戊': 'earth', '己': 'earth',
      '庚': 'metal', '辛': 'metal',
      '壬': 'water', '癸': 'water'
    };

    const branchElements: { [key: string]: keyof FiveElements } = {
      '子': 'water', '丑': 'earth', '寅': 'wood', '卯': 'wood',
      '辰': 'earth', '巳': 'fire', '午': 'fire', '未': 'earth',
      '申': 'metal', '酉': 'metal', '戌': 'earth', '亥': 'water'
    };

    // 각 기둥의 오행 계산
    [bazi.year, bazi.month, bazi.day, bazi.hour].forEach(pillar => {
      if (stemElements[pillar.stem]) {
        elements[stemElements[pillar.stem]]++;
      }
      if (branchElements[pillar.branch]) {
        elements[branchElements[pillar.branch]]++;
      }
    });

    return elements;
  }

  private analyzeDayMasterStrength(bazi: Bazi, fiveElements: FiveElements): "신강" | "신약" {
    // 간단한 신강/신약 판단 로직
    // 실제로는 더 복잡한 명리학적 계산이 필요
    const dayMasterElement = this.getStemElement(bazi.day.stem);
    const dayMasterCount = fiveElements[dayMasterElement];
    
    // 월지의 영향도 고려
    const monthBranchElement = this.getBranchElement(bazi.month.branch);
    const isMonthSupporting = this.isElementSupporting(dayMasterElement, monthBranchElement);
    
    // 기본적인 판단: 일간과 같은 오행이 많거나 월지가 도움이 되면 신강
    if (dayMasterCount >= 3 || (dayMasterCount >= 2 && isMonthSupporting)) {
      return "신강";
    }
    
    return "신약";
  }

  private getStemElement(stem: string): keyof FiveElements {
    const stemElements: { [key: string]: keyof FiveElements } = {
      '甲': 'wood', '乙': 'wood',
      '丙': 'fire', '丁': 'fire',
      '戊': 'earth', '己': 'earth',
      '庚': 'metal', '辛': 'metal',
      '壬': 'water', '癸': 'water'
    };
    return stemElements[stem] || 'wood';
  }

  private getBranchElement(branch: string): keyof FiveElements {
    const branchElements: { [key: string]: keyof FiveElements } = {
      '子': 'water', '丑': 'earth', '寅': 'wood', '卯': 'wood',
      '辰': 'earth', '巳': 'fire', '午': 'fire', '未': 'earth',
      '申': 'metal', '酉': 'metal', '戌': 'earth', '亥': 'water'
    };
    return branchElements[branch] || 'wood';
  }

  private isElementSupporting(dayElement: keyof FiveElements, monthElement: keyof FiveElements): boolean {
    // 오행 상생 관계: 목생화, 화생토, 토생금, 금생수, 수생목
    const supportingRelations: { [key in keyof FiveElements]: (keyof FiveElements)[] } = {
      wood: ['water'],
      fire: ['wood'],
      earth: ['fire'],
      metal: ['earth'],
      water: ['metal']
    };
    
    return supportingRelations[dayElement].includes(monthElement) || dayElement === monthElement;
  }

  private analyzeTenGods(_bazi: Bazi, _dayMaster: string): TenGods {
    // 십신 분석 - 기본적인 구현
    // 실제로는 더 정교한 십신 계산이 필요
    const tenGods: TenGods = {};
    
    // 일간을 기준으로 다른 간지들과의 십신 관계 계산
    // 여기서는 간단한 예시만 구현
    tenGods.friend = "비견";
    tenGods.robber = "겁재";
    
    return tenGods;
  }

  private calculateDaeun(lunar: ReturnType<Solar['getLunar']>, bazi: Bazi): DaeunPeriod[] {
    // 대운 계산 - 기본적인 구현
    const daeun: DaeunPeriod[] = [];
    
    // 성별과 년주에 따른 대운 방향 결정 (여기서는 순행으로 가정)
    const startAge = 8; // 기본 기운 시작 나이
    
    // 월주부터 시작하여 10년씩 대운 계산
    for (let i = 0; i < 8; i++) {
      daeun.push({
        age: startAge + (i * 10),
        stem: bazi.month.stem, // 실제로는 간지 순서에 따라 계산
        branch: bazi.month.branch
      });
    }
    
    return daeun;
  }

  private analyzeKeyInteractions(bazi: Bazi): string[] {
    const interactions: string[] = [];
    
    // 지지 합충형파 관계 분석
    const branches = [bazi.year.branch, bazi.month.branch, bazi.day.branch, bazi.hour.branch];
    
    // 충 관계 확인
    const conflicts: { [key: string]: string } = {
      '子': '午', '午': '子',
      '丑': '未', '未': '丑',
      '寅': '申', '申': '寅',
      '卯': '酉', '酉': '卯',
      '辰': '戌', '戌': '辰',
      '巳': '亥', '亥': '巳'
    };
    
    for (let i = 0; i < branches.length; i++) {
      for (let j = i + 1; j < branches.length; j++) {
        if (conflicts[branches[i]] === branches[j]) {
          interactions.push(`${branches[i]}${branches[j]}충`);
        }
      }
    }
    
    // 삼합 관계 확인 (간단한 예시)
    if (branches.includes('寅') && branches.includes('午') && branches.includes('戌')) {
      interactions.push('인오술 삼합');
    }
    
    return interactions;
  }
}

export const sajuDataAnalyzer = new SajuDataAnalyzer();
