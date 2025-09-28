// 사주 한자 번역 및 설명 유틸리티

export interface SajuTranslation {
  korean: string;
  meaning: string;
}

// 천간 (10개)
export const heavenlyStems: Record<string, SajuTranslation> = {
  '甲': { korean: '갑', meaning: '큰 나무, 리더십과 개척 정신' },
  '乙': { korean: '을', meaning: '작은 나무, 유연함과 적응력' },
  '丙': { korean: '병', meaning: '태양, 밝고 활발한 에너지' },
  '丁': { korean: '정', meaning: '촛불, 섬세하고 따뜻한 마음' },
  '戊': { korean: '무', meaning: '산, 안정감과 포용력' },
  '己': { korean: '기', meaning: '밭, 실용적이고 현실적' },
  '庚': { korean: '경', meaning: '쇠, 강인함과 정의감' },
  '辛': { korean: '신', meaning: '보석, 예민함과 완벽주의' },
  '壬': { korean: '임', meaning: '바다, 포용력과 지혜' },
  '癸': { korean: '계', meaning: '이슬, 순수함과 직관력' }
};

// 지지 (12개)
export const earthlyBranches: Record<string, SajuTranslation> = {
  '子': { korean: '자', meaning: '쥐띠, 지혜롭고 적응력이 뛰어남' },
  '丑': { korean: '축', meaning: '소띠, 성실하고 끈기가 강함' },
  '寅': { korean: '인', meaning: '호랑이띠, 용기 있고 리더십이 강함' },
  '卯': { korean: '묘', meaning: '토끼띠, 온화하고 예술적 감각' },
  '辰': { korean: '진', meaning: '용띠, 역동적이고 창조적' },
  '巳': { korean: '사', meaning: '뱀띠, 지혜롭고 신비로운 매력' },
  '午': { korean: '오', meaning: '말띠, 활발하고 사교적' },
  '未': { korean: '미', meaning: '양띠, 부드럽고 배려심이 깊음' },
  '申': { korean: '신', meaning: '원숭이띠, 영리하고 재치가 뛰어남' },
  '酉': { korean: '유', meaning: '닭띠, 꼼꼼하고 책임감이 강함' },
  '戌': { korean: '술', meaning: '개띠, 충성스럽고 정의로움' },
  '亥': { korean: '해', meaning: '돼지띠, 관대하고 인정이 많음' }
};

// 십신 (10개)
export const tenGods: Record<string, SajuTranslation> = {
  '비견': { korean: '비견', meaning: '같은 오행, 동료나 형제 관계' },
  '겁재': { korean: '겁재', meaning: '같은 오행 음양 다름, 경쟁 관계' },
  '식신': { korean: '식신', meaning: '내가 생하는 오행, 표현력과 재능' },
  '상관': { korean: '상관', meaning: '내가 생하는 오행 음양 다름, 창의성' },
  '편재': { korean: '편재', meaning: '내가 극하는 오행, 유동적 재물' },
  '정재': { korean: '정재', meaning: '내가 극하는 오행 음양 다름, 안정적 재물' },
  '편관': { korean: '편관', meaning: '나를 극하는 오행, 권력과 압박' },
  '정관': { korean: '정관', meaning: '나를 극하는 오행 음양 다름, 명예와 지위' },
  '편인': { korean: '편인', meaning: '나를 생하는 오행, 학문과 종교' },
  '정인': { korean: '정인', meaning: '나를 생하는 오행 음양 다름, 어머니와 보호' }
};

// 오행
export const fiveElements: Record<string, SajuTranslation> = {
  '목': { korean: '목', meaning: '나무, 성장과 발전의 기운' },
  '화': { korean: '화', meaning: '불, 활동과 열정의 기운' },
  '토': { korean: '토', meaning: '흙, 안정과 포용의 기운' },
  '금': { korean: '금', meaning: '쇠, 정리와 완성의 기운' },
  '수': { korean: '수', meaning: '물, 지혜와 유연함의 기운' }
};

// 사주 용어 설명
export const sajuTerms: Record<string, SajuTranslation> = {
  '신강': { korean: '신강', meaning: '일간이 강함, 자립심이 강하고 주도적' },
  '신약': { korean: '신약', meaning: '일간이 약함, 협조적이고 도움이 필요' },
  '대운': { korean: '대운', meaning: '10년 단위 운세, 인생의 큰 흐름' },
  '세운': { korean: '세운', meaning: '1년 단위 운세, 그해의 운세' },
  '월운': { korean: '월운', meaning: '1달 단위 운세, 그달의 운세' },
  '일주': { korean: '일주', meaning: '출생일의 천간지지, 본인의 핵심' },
  '년주': { korean: '년주', meaning: '출생년의 천간지지, 조상과 뿌리' },
  '월주': { korean: '월주', meaning: '출생월의 천간지지, 부모와 성장' },
  '시주': { korean: '시주', meaning: '출생시의 천간지지, 자녀와 미래' },
  '풍수': { korean: '풍수', meaning: '바람과 물의 기운, 공간의 에너지 흐름' },
  '지리': { korean: '지리', meaning: '땅의 이치, 지형과 방위의 영향' },
  '방위': { korean: '방위', meaning: '동서남북의 방향, 각각 다른 기운' },
  '용신': { korean: '용신', meaning: '사주에서 필요한 오행, 보완해야 할 기운' },
  '기문': { korean: '기문', meaning: '시간과 공간의 길흉을 보는 술법' },
  '명당': { korean: '명당', meaning: '좋은 기운이 모이는 길한 땅' },
  '혈': { korean: '혈', meaning: '땅의 기운이 집중되는 핵심 지점' },
  '청룡': { korean: '청룡', meaning: '동쪽 방위, 목의 기운' },
  '백호': { korean: '백호', meaning: '서쪽 방위, 금의 기운' },
  '주작': { korean: '주작', meaning: '남쪽 방위, 화의 기운' },
  '현무': { korean: '현무', meaning: '북쪽 방위, 수의 기운' }
};

/**
 * 사주 텍스트에서 한자를 찾아 한글 풀이를 추가하는 함수
 */
export function translateSajuText(text: string): string {
  let translatedText = text;

  // 천간 번역
  Object.entries(heavenlyStems).forEach(([chinese, translation]) => {
    const regex = new RegExp(chinese, 'g');
    translatedText = translatedText.replace(regex, `${chinese}(${translation.korean})`);
  });

  // 지지 번역
  Object.entries(earthlyBranches).forEach(([chinese, translation]) => {
    const regex = new RegExp(chinese, 'g');
    translatedText = translatedText.replace(regex, `${chinese}(${translation.korean})`);
  });

  return translatedText;
}

/**
 * 사주 용어의 의미를 설명하는 함수
 */
export function getSajuTermMeaning(term: string): string | null {
  // 천간 의미
  if (heavenlyStems[term]) {
    return heavenlyStems[term].meaning;
  }
  
  // 지지 의미
  if (earthlyBranches[term]) {
    return earthlyBranches[term].meaning;
  }
  
  // 십신 의미
  if (tenGods[term]) {
    return tenGods[term].meaning;
  }
  
  // 오행 의미
  if (fiveElements[term]) {
    return fiveElements[term].meaning;
  }
  
  // 기타 사주 용어
  if (sajuTerms[term]) {
    return sajuTerms[term].meaning;
  }
  
  return null;
}

/**
 * 사주 리포트에 용어 설명을 추가하는 함수
 */
export function enhanceSajuReport(report: string): string {
  let enhancedReport = translateSajuText(report);
  
  // 주요 용어들에 대한 설명을 각주로 추가
  const termsFound: string[] = [];
  
  // 신강/신약 설명 추가
  if (enhancedReport.includes('신강') && !termsFound.includes('신강')) {
    enhancedReport += '\n\n💡 **용어 설명**\n';
    enhancedReport += `- **신강**: ${sajuTerms['신강'].meaning}\n`;
    termsFound.push('신강');
  }
  
  if (enhancedReport.includes('신약') && !termsFound.includes('신약')) {
    if (!enhancedReport.includes('💡 **용어 설명**')) {
      enhancedReport += '\n\n💡 **용어 설명**\n';
    }
    enhancedReport += `- **신약**: ${sajuTerms['신약'].meaning}\n`;
    termsFound.push('신약');
  }
  
  // 대운 설명 추가
  if (enhancedReport.includes('대운') && !termsFound.includes('대운')) {
    if (!enhancedReport.includes('💡 **용어 설명**')) {
      enhancedReport += '\n\n💡 **용어 설명**\n';
    }
    enhancedReport += `- **대운**: ${sajuTerms['대운'].meaning}\n`;
    termsFound.push('대운');
  }
  
  return enhancedReport;
}

/**
 * 사주팔자를 한글로 번역하여 표시
 */
export function formatSajuPillars(year: string, month: string, day: string, hour: string): string {
  const translatePillar = (pillar: string) => {
    if (pillar.length !== 2) return pillar;
    const stem = pillar[0];
    const branch = pillar[1];
    const stemKr = heavenlyStems[stem]?.korean || stem;
    const branchKr = earthlyBranches[branch]?.korean || branch;
    return `${stem}${branch}(${stemKr}${branchKr})`;
  };

  return `${translatePillar(year)} ${translatePillar(month)} ${translatePillar(day)} ${translatePillar(hour)}`;
}
