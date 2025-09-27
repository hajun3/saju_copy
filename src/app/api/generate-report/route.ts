// API Route: 최종 사주 리포트 생성 (Agent 3)

import { NextRequest, NextResponse } from 'next/server';
import { sajuInterpreter } from '@/agents/agent3-saju-interpreter';
import { logger } from '@/utils/logger';

export async function POST(request: NextRequest) {
  try {
    const { 
      sajuData, 
      dialogueHistory, 
      expertType,
      transactionId 
    } = await request.json();

    if (!sajuData || !dialogueHistory || !expertType || !transactionId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    logger.log(
      transactionId,
      'API Route: generate-report',
      'INFO',
      'Input',
      'Received report generation request',
      { expertType, questionsCount: dialogueHistory.questions?.length || 0 }
    );

    const result = await sajuInterpreter.process(
      {
        sajuData,
        dialogueHistory,
        expertType
      },
      transactionId
    );

    if (!result.success) {
      logger.logError(
        transactionId,
        'API Route: generate-report',
        result.error || 'Report generation failed'
      );
      
      return NextResponse.json(
        { error: result.error || 'Report generation failed' },
        { status: 500 }
      );
    }

    logger.log(
      transactionId,
      'API Route: generate-report',
      'INFO',
      'Output',
      'Report generation completed successfully',
      { reportLength: result.finalReport.length }
    );

    return NextResponse.json({
      success: true,
      report: result.finalReport
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    logger.logError(
      'unknown',
      'API Route: generate-report',
      errorMessage,
      { error }
    );

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

