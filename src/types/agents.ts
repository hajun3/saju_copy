// AI 에이전트 관련 타입 정의

import { SajuAnalysisData, ExpertType, DialogueHistory } from './saju';

export interface LogEntry {
  timestamp: string;
  transactionId: string;
  agentName: string;
  logLevel: 'INFO' | 'ERROR' | 'DEBUG' | 'WARN';
  stage: 'Input' | 'Execution' | 'Output' | 'Error';
  message: string;
  payload?: unknown;
}

// Agent 1: 사주 데이터 분석가
export interface Agent1Input {
  birthDate: Date;
}

export interface Agent1Output {
  sajuData: SajuAnalysisData;
  success: boolean;
  error?: string;
}

// Agent 2: 고민 분석 및 질문 생성가
export interface Agent2Input {
  sajuData: SajuAnalysisData;
  expertType: ExpertType;
  initialConcern: string;
  previousAnswers?: string[];
}

export interface Agent2Output {
  dialogueHistory: DialogueHistory;
  nextQuestion?: string;
  isComplete: boolean;
  shouldProceedDirectly?: boolean;
}

// Agent 3: 전문 사주 해설가
export interface Agent3Input {
  sajuData: SajuAnalysisData;
  dialogueHistory: DialogueHistory;
  expertType: ExpertType;
}

export interface Agent3Output {
  finalReport: string; // Markdown 형식
  success: boolean;
  error?: string;
}

// Agent 4: 채팅 상담가
export interface Agent4Input {
  sajuData: SajuAnalysisData;
  finalReport: string;
  dialogueHistory: DialogueHistory;
  currentQuestion: string;
  chatHistory: ConversationRecord[];
}

export interface Agent4Output {
  response: string;
  suggestedQuestions: string[];
  success: boolean;
  error?: string;
}

export interface ConversationRecord {
  message: string;
  isUser: boolean;
  timestamp: Date;
}

// 공통 에이전트 인터페이스
export interface BaseAgent<TInput, TOutput> {
  name: string;
  process(input: TInput, transactionId: string): Promise<TOutput>;
}

// Gemini API 관련
export interface GeminiResponse {
  text: string;
  success: boolean;
  error?: string;
}

export interface GeminiRequest {
  prompt: string;
  temperature?: number;
  maxTokens?: number;
}
