// 사주 관련 타입 정의

export interface BaziPillar {
  stem: string; // 천간
  branch: string; // 지지
}

export interface Bazi {
  year: BaziPillar;
  month: BaziPillar;
  day: BaziPillar;
  hour: BaziPillar;
}

export interface FiveElements {
  wood: number;
  fire: number;
  earth: number;
  metal: number;
  water: number;
}

export interface TenGods {
  friend?: string; // 비견
  robber?: string; // 겁재
  food?: string; // 식신
  hurt?: string; // 상관
  wealth?: string; // 정재
  partialWealth?: string; // 편재
  officer?: string; // 정관
  partialOfficer?: string; // 편관(칠살)
  seal?: string; // 정인
  partialSeal?: string; // 편인
}

export interface DaeunPeriod {
  age: number;
  stem: string;
  branch: string;
}

export interface SajuAnalysisData {
  bazi: Bazi;
  dayMaster: string;
  strength: "신강" | "신약";
  fiveElements: FiveElements;
  tenGods: TenGods;
  daeun: DaeunPeriod[];
  keyInteractions: string[];
}

export interface UserInput {
  birthDate: Date;
  expertType: ExpertType;
  initialConcern: string;
}

export type ExpertType = "재물운" | "직업운" | "연애운" | "건강운" | "학업운" | "풍수지리";

export interface ConversationRecord {
  userMessage: string;
  timestamp: Date;
  isInitialConcern?: boolean;
}

export interface QuestionResponse {
  question: string;
  answer: string;
  timestamp: Date;
}

export interface DialogueHistory {
  initialConcern: string;
  questions: QuestionResponse[];
  expertType: ExpertType;
}

