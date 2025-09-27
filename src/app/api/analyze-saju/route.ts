// API Route: 사주 데이터 분석 (Agent 1)

import { NextRequest, NextResponse } from 'next/server';
import { sajuDataAnalyzer } from '@/agents/agent1-saju-analyzer';
import { logger } from '@/utils/logger';

export async function POST(request: NextRequest) {
  try {
    const { birthDate, transactionId } = await request.json();

    if (!birthDate || !transactionId) {
      return NextResponse.json(
        { error: 'birthDate and transactionId are required' },
        { status: 400 }
      );
    }

    logger.log(
      transactionId,
      'API Route: analyze-saju',
      'INFO',
      'Input',
      'Received saju analysis request',
      { birthDate }
    );

    const result = await sajuDataAnalyzer.process(
      { birthDate: new Date(birthDate) },
      transactionId
    );

    if (!result.success) {
      logger.logError(
        transactionId,
        'API Route: analyze-saju',
        result.error || 'Saju analysis failed'
      );
      
      return NextResponse.json(
        { error: result.error || 'Saju analysis failed' },
        { status: 500 }
      );
    }

    logger.log(
      transactionId,
      'API Route: analyze-saju',
      'INFO',
      'Output',
      'Saju analysis completed successfully'
    );

    return NextResponse.json({
      success: true,
      sajuData: result.sajuData
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    logger.logError(
      'unknown',
      'API Route: analyze-saju',
      errorMessage,
      { error }
    );

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

