// Gemini AI API 유틸리티

import { GoogleGenerativeAI } from '@google/generative-ai';
import { GeminiRequest, GeminiResponse } from '@/types/agents';
import { logger } from './logger';

export class GeminiService {
  private genAI: GoogleGenerativeAI | null = null;
  private model: ReturnType<GoogleGenerativeAI['getGenerativeModel']> | null = null;

  constructor() {
    const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (apiKey && apiKey !== 'your_gemini_api_key_here') {
      this.genAI = new GoogleGenerativeAI(apiKey);
      this.model = this.genAI.getGenerativeModel({ 
        model: 'gemini-2.0-flash-lite'
      });
    }
  }

  async generateContent(
    request: GeminiRequest,
    transactionId: string,
    agentName: string,
    retryCount: number = 0
  ): Promise<GeminiResponse> {
    const maxRetries = 4;

    if (!this.model) {
      return {
        text: '',
        success: false,
        error: 'Gemini API 키가 설정되지 않았습니다. .env.local 파일에 NEXT_PUBLIC_GEMINI_API_KEY를 설정해주세요.'
      };
    }

    try {
      logger.logExecution(
        transactionId,
        agentName,
        'Calling Gemini API',
        { promptLength: request.prompt.length, temperature: request.temperature }
      );

      const result = await this.model.generateContent({
        contents: [{ role: 'user', parts: [{ text: request.prompt }] }],
        generationConfig: {
          temperature: request.temperature || 0.7,
          maxOutputTokens: request.maxTokens || 1500,
          topP: 0.8,
          topK: 40,
        },
      });

      const response = await result.response;
      const text = response.text();

      logger.logExecution(
        transactionId,
        agentName,
        'Gemini API response received',
        { responseLength: text.length }
      );

      return {
        text,
        success: true
      };

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const isServiceUnavailable = errorMessage.includes('503') || errorMessage.includes('Service Unavailable');
      
      logger.logError(
        transactionId,
        agentName,
        `Gemini API call failed (attempt ${retryCount + 1}): ${errorMessage}`,
        { error, retryCount }
      );

      // 503 오류의 경우 더 많이 재시도
      const shouldRetry = retryCount < maxRetries || (isServiceUnavailable && retryCount < maxRetries + 2);
      
      if (shouldRetry) {
        logger.logExecution(
          transactionId,
          agentName,
          `Retrying Gemini API call (${retryCount + 1}/${maxRetries})`
        );
        
        // 지수 백오프: 2초, 4초, 8초, 16초...
        const delay = Math.pow(2, retryCount + 1) * 1000;
        await new Promise(resolve => setTimeout(resolve, delay));
        
        return this.generateContent(request, transactionId, agentName, retryCount + 1);
      }

      return {
        text: '',
        success: false,
        error: isServiceUnavailable 
          ? 'Gemini 서버가 일시적으로 과부하 상태입니다. 잠시 후 다시 시도해 주세요.'
          : 'AI 서버에 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'
      };
    }
  }
}

export const geminiService = new GeminiService();
