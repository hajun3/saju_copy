// 로컬 스토리지 유틸리티

export interface StoredSajuData {
  birthDate: Date;
  timestamp: number;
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
 * 저장된 생년월일의 요약 정보 반환
 */
export function getSavedBirthDateSummary(): string | null {
  const birthDate = getSajuBirthDate();
  if (!birthDate) return null;
  
  const dateStr = `${birthDate.getFullYear()}년 ${birthDate.getMonth() + 1}월 ${birthDate.getDate()}일`;
  const timeStr = `${birthDate.getHours()}시 ${birthDate.getMinutes()}분`;
  
  return `${dateStr} ${timeStr} 출생`;
}
