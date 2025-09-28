// 로컬 스토리지 유틸리티
import { heavenlyStems, earthlyBranches } from './saju-translator';
import { Solar } from 'lunar-typescript';

export interface SajuPillar {
  stem: string;
  branch: string;
}

export interface StoredSajuData {
  birthDate: Date;
  timestamp: number;
  sajuData?: {
    year: SajuPillar;
    month: SajuPillar;
    day: SajuPillar;
    hour: SajuPillar;
    dayMaster: string;
    strength: "신강" | "신약";
  };
}

const STORAGE_KEY = 'saju_consultation_data';
const STORAGE_EXPIRY = 7 * 24 * 60 * 60 * 1000; // 7일

/**
 * 사주 기본 정보(생년월일)를 로컬 스토리지에 저장
 */
export function saveSajuBirthDate(birthDate: Date): void {
  try {
    const data: StoredSajuData = {
      birthDate,
      timestamp: Date.now()
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('사주 데이터 저장 실패:', error);
  }
}

/**
 * 사주 데이터(생년월일 + 만세력)를 로컬 스토리지에 저장
 */
export function saveSajuData(birthDate: Date, sajuData: {
  year: SajuPillar;
  month: SajuPillar;
  day: SajuPillar;
  hour: SajuPillar;
  dayMaster: string;
  strength: "신강" | "신약";
}): void {
  try {
    const data: StoredSajuData = {
      birthDate,
      timestamp: Date.now(),
      sajuData
    };
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn('사주 데이터 저장 실패:', error);
  }
}

/**
 * 로컬 스토리지에서 사주 기본 정보 불러오기
 */
export function getSajuBirthDate(): Date | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    
    const data: StoredSajuData = JSON.parse(stored);
    
    // 만료 확인
    if (Date.now() - data.timestamp > STORAGE_EXPIRY) {
      clearSajuData();
      return null;
    }
    
    // Date 객체 복원
    return new Date(data.birthDate);
  } catch (error) {
    console.warn('사주 데이터 불러오기 실패:', error);
    return null;
  }
}

/**
 * 저장된 사주 데이터 삭제
 */
export function clearSajuData(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn('사주 데이터 삭제 실패:', error);
  }
}

/**
 * 저장된 생년월일이 있는지 확인
 */
export function hasSavedBirthDate(): boolean {
  const birthDate = getSajuBirthDate();
  return birthDate !== null;
}

/**
 * 저장된 전체 사주 데이터 가져오기
 */
export function getSavedSajuData(): StoredSajuData | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    
    const data: StoredSajuData = JSON.parse(stored);
    
    // 만료 확인
    if (Date.now() - data.timestamp > STORAGE_EXPIRY) {
      clearSajuData();
      return null;
    }
    
    // Date 객체 복원
    data.birthDate = new Date(data.birthDate);
    return data;
  } catch (error) {
    console.warn('사주 데이터 불러오기 실패:', error);
    return null;
  }
}

/**
 * 저장된 생년월일의 요약 정보 반환
 */
export function getSavedBirthDateSummary(): string | null {
  const birthDate = getSajuBirthDate();
  if (!birthDate) return null;
  
  const dateStr = `${birthDate.getFullYear()}년 ${birthDate.getMonth() + 1}월 ${birthDate.getDate()}일`;
  const timeStr = `${birthDate.getHours()}시 ${birthDate.getMinutes()}분`;
  
  return `${dateStr} ${timeStr} 출생`;
}

/**
 * 생년월일로부터 만세력 계산
 */
function calculateSajuFromBirthDate(birthDate: Date) {
  try {
    // 양력을 음력으로 변환
    const solar = Solar.fromDate(birthDate);
    const lunar = solar.getLunar();
    
    // 사주팔자 계산
    const eightChar = lunar.getEightChar();
    
    return {
      year: { stem: eightChar.getYear(), branch: eightChar.getYearZhi() },
      month: { stem: eightChar.getMonth(), branch: eightChar.getMonthZhi() },
      day: { stem: eightChar.getDay(), branch: eightChar.getDayZhi() },
      hour: { stem: eightChar.getTime(), branch: eightChar.getTimeZhi() },
      dayMaster: eightChar.getDay()
    };
  } catch (error) {
    console.warn('만세력 계산 실패:', error);
    return null;
  }
}

/**
 * 저장된 사주 데이터의 상세 정보 반환 (만세력 포함)
 */
export function getSavedSajuSummary(): string | null {
  const data = getSavedSajuData();
  if (!data) return null;
  
  const dateStr = `${data.birthDate.getFullYear()}년 ${data.birthDate.getMonth() + 1}월 ${data.birthDate.getDate()}일`;
  const timeStr = `${data.birthDate.getHours()}시 ${data.birthDate.getMinutes()}분`;
  
  let summary = `🗓️ ${dateStr} ${timeStr} 출생`;
  
  // 저장된 사주 데이터가 있으면 사용, 없으면 생년월일로 계산
  let sajuInfo = data.sajuData;
  if (!sajuInfo) {
    const calculated = calculateSajuFromBirthDate(data.birthDate);
    if (calculated) {
      sajuInfo = {
        ...calculated,
        strength: "신약" as const // 기본값
      };
    }
  }
  
  if (sajuInfo) {
    const { year, month, day, hour } = sajuInfo;
    
    // 각 기둥을 간결하게 표시
    const translatePillar = (stem: string, branch: string) => {
      // Agent1에서 저장된 데이터는 stem이 "甲子" 형태일 수 있으므로 첫 글자만 추출
      const actualStem = stem.length > 1 ? stem[0] : stem;
      const actualBranch = branch;
      
      const stemKr = heavenlyStems[actualStem]?.korean || actualStem;
      const branchKr = earthlyBranches[actualBranch]?.korean || actualBranch;
      return `${actualStem}${actualBranch}(${stemKr}${branchKr})`;
    };
    
    summary += `\n\n📅 ${translatePillar(year.stem, year.branch)} ${translatePillar(month.stem, month.branch)} ${translatePillar(day.stem, day.branch)} ${translatePillar(hour.stem, hour.branch)}`;
  }
  
  return summary;
}
