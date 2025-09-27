// API Route: 고민 분석 및 질문 생성 (Agent 2)

import { NextRequest, NextResponse } from 'next/server';
import { concernAnalyzer } from '@/agents/agent2-concern-analyzer';
import { logger } from '@/utils/logger';

export async function POST(request: NextRequest) {
  try {
    const { 
      sajuData, 
      expertType, 
      initialConcern, 
      previousAnswers,
      transactionId 
    } = await request.json();

    if (!sajuData || !expertType || !initialConcern || !transactionId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    logger.log(
      transactionId,
      'API Route: analyze-concern',
      'INFO',
      'Input',
      'Received concern analysis request',
      { expertType, initialConcern, previousAnswersCount: previousAnswers?.length || 0 }
    );

    const result = await concernAnalyzer.process(
      {
        sajuData,
        expertType,
        initialConcern,
        previousAnswers
      },
      transactionId
    );

    logger.log(
      transactionId,
      'API Route: analyze-concern',
      'INFO',
      'Output',
      'Concern analysis completed',
      { isComplete: result.isComplete, hasNextQuestion: !!result.nextQuestion }
    );

    return NextResponse.json({
      success: true,
      dialogueHistory: result.dialogueHistory,
      nextQuestion: result.nextQuestion,
      isComplete: result.isComplete,
      shouldProceedDirectly: result.shouldProceedDirectly
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    logger.logError(
      'unknown',
      'API Route: analyze-concern',
      errorMessage,
      { error }
    );

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

