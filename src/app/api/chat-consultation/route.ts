// API Route: 채팅 상담 (Agent 4)

import { NextRequest, NextResponse } from 'next/server';
import { chatCounselor } from '@/agents/agent4-chat-counselor';
import { logger } from '@/utils/logger';

export async function POST(request: NextRequest) {
  try {
    const { 
      sajuData,
      finalReport,
      dialogueHistory,
      currentQuestion,
      chatHistory,
      transactionId 
    } = await request.json();

    if (!sajuData || !finalReport || !dialogueHistory || !currentQuestion || !transactionId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    logger.log(
      transactionId,
      'API Route: chat-consultation',
      'INFO',
      'Input',
      'Received chat consultation request',
      { currentQuestion, chatHistoryLength: chatHistory?.length || 0 }
    );

    const result = await chatCounselor.process(
      {
        sajuData,
        finalReport,
        dialogueHistory,
        currentQuestion,
        chatHistory: chatHistory || []
      },
      transactionId
    );

    if (!result.success) {
      logger.logError(
        transactionId,
        'API Route: chat-consultation',
        result.error || 'Chat consultation failed'
      );
      
      return NextResponse.json(
        { error: result.error || 'Chat consultation failed' },
        { status: 500 }
      );
    }

    logger.log(
      transactionId,
      'API Route: chat-consultation',
      'INFO',
      'Output',
      'Chat consultation completed successfully',
      { responseLength: result.response.length, suggestedQuestionsCount: result.suggestedQuestions.length }
    );

    return NextResponse.json({
      success: true,
      response: result.response,
      suggestedQuestions: result.suggestedQuestions
    });

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    logger.logError(
      'unknown',
      'API Route: chat-consultation',
      errorMessage,
      { error }
    );

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

