// 로깅 유틸리티

import { LogEntry } from '@/types/agents';

export class Logger {
  private static instance: Logger;
  private logs: LogEntry[] = [];

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public log(
    transactionId: string,
    agentName: string,
    logLevel: LogEntry['logLevel'],
    stage: LogEntry['stage'],
    message: string,
    payload?: unknown
  ): void {
    const logEntry: LogEntry = {
      timestamp: new Date().toISOString(),
      transactionId,
      agentName,
      logLevel,
      stage,
      message,
      payload
    };

    this.logs.push(logEntry);
    
    // 개발 환경에서는 콘솔에도 출력
    if (process.env.NODE_ENV === 'development') {
      console.log(JSON.stringify(logEntry, null, 2));
    }
  }

  public getLogs(transactionId?: string): LogEntry[] {
    if (transactionId) {
      return this.logs.filter(log => log.transactionId === transactionId);
    }
    return [...this.logs];
  }

  public clearLogs(): void {
    this.logs = [];
  }

  // 에이전트별 로깅 헬퍼 메서드
  public logInput(transactionId: string, agentName: string, input: unknown): void {
    this.log(transactionId, agentName, 'INFO', 'Input', 'Processing input data', input);
  }

  public logExecution(transactionId: string, agentName: string, message: string, payload?: unknown): void {
    this.log(transactionId, agentName, 'INFO', 'Execution', message, payload);
  }

  public logOutput(transactionId: string, agentName: string, output: unknown): void {
    this.log(transactionId, agentName, 'INFO', 'Output', 'Generated output', output);
  }

  public logError(transactionId: string, agentName: string, error: Error | string, payload?: unknown): void {
    const errorMessage = error instanceof Error ? error.message : error;
    this.log(transactionId, agentName, 'ERROR', 'Error', errorMessage, payload);
  }
}

export const logger = Logger.getInstance();
