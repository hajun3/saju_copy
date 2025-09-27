'use client';

import { useState, useEffect } from 'react';
import { ExpertType } from '@/types/saju';

interface QuestionFlowProps {
  transactionId: string;
  birthDate: Date;
  expertType: ExpertType;
  initialConcern: string;
  onComplete: (dialogueHistory: Record<string, unknown>, sajuData: Record<string, unknown>) => void;
}

export default function QuestionFlow({
  transactionId,
  birthDate,
  expertType,
  initialConcern,
  onComplete
}: QuestionFlowProps) {
  const [sajuData, setSajuData] = useState<Record<string, unknown> | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<string>('');
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  // const [isComplete, setIsComplete] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDirectOption, setShowDirectOption] = useState(false);

  useEffect(() => {
    const initFlow = async () => {
      try {
        setLoading(true);
        setError(null);

        // 1. 사주 데이터 분석 (Agent 1)
        const sajuResponse = await fetch('/api/analyze-saju', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ birthDate, transactionId })
        });

        if (!sajuResponse.ok) {
          throw new Error('사주 분석에 실패했습니다.');
        }

        const sajuResult = await sajuResponse.json();
        setSajuData(sajuResult.sajuData);

        // 2. 초기 고민 분석 (Agent 2)
        const concernResponse = await fetch('/api/analyze-concern', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sajuData: sajuResult.sajuData,
            expertType,
            initialConcern,
            transactionId
          })
        });

        if (!concernResponse.ok) {
          throw new Error('고민 분석에 실패했습니다.');
        }

        const concernResult = await concernResponse.json();

        if (concernResult.shouldProceedDirectly || concernResult.isComplete) {
          // 바로 결과로 이동
          onComplete(concernResult.dialogueHistory, sajuResult.sajuData);
        } else {
          // 추가 질문 시작
          setCurrentQuestion(concernResult.nextQuestion);
          setShowDirectOption(true);
        }

      } catch (err) {
        setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
      } finally {
        setLoading(false);
      }
    };
    
    initFlow();
  }, [birthDate, transactionId, expertType, initialConcern, onComplete]);


  const handleAnswerSubmit = async () => {
    if (!currentAnswer.trim()) {
      alert('답변을 입력해주세요.');
      return;
    }

    try {
      setLoading(true);
      const newAnswers = [...answers, currentAnswer.trim()];
      setAnswers(newAnswers);
      setCurrentAnswer('');

      const response = await fetch('/api/analyze-concern', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sajuData,
          expertType,
          initialConcern,
          previousAnswers: newAnswers,
          transactionId
        })
      });

      if (!response.ok) {
        throw new Error('고민 분석에 실패했습니다.');
      }

      const result = await response.json();

      if (result.isComplete) {
        // setIsComplete(true);
        if (sajuData) {
          onComplete(result.dialogueHistory, sajuData);
        }
      } else {
        setCurrentQuestion(result.nextQuestion);
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleDirectProceed = () => {
    if (sajuData) {
      const dialogueHistory = {
        initialConcern,
        questions: answers.map((answer, index) => ({
          question: `질문 ${index + 1}`,
          answer,
          timestamp: new Date()
        })),
        expertType
      };
      onComplete(dialogueHistory, sajuData);
    }
  };

  if (loading && !currentQuestion) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            사주 정보를 분석하고 있습니다...
          </h3>
          <p className="text-gray-600">
            사주팔자를 계산하고 오행을 분석하고 있어요
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="text-center">
          <div className="text-red-600 text-4xl mb-4">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">오류 발생</h3>
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            다시 시도하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">심층 분석 질문</h2>
          <div className="text-sm text-gray-500">
            {answers.length + 1}/3 질문
          </div>
        </div>
        <p className="text-gray-600">
          더 정확한 상담을 위해 몇 가지 질문에 답해주세요
        </p>
      </div>

      {/* 진행 상황 표시 */}
      <div className="mb-8">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>진행 상황</span>
          <span>{Math.round(((answers.length + 1) / 3) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((answers.length + 1) / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* 이전 질문과 답변 */}
      {answers.length > 0 && (
        <div className="mb-6 space-y-4">
          <h3 className="font-medium text-gray-700">이전 답변</h3>
          {answers.map((answer, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4">
              <div className="text-sm text-gray-600 mb-2">질문 {index + 1}</div>
              <div className="text-gray-800">{answer}</div>
            </div>
          ))}
        </div>
      )}

      {/* 현재 질문 */}
      {currentQuestion && (
        <div className="mb-6">
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h3 className="font-medium text-purple-800 mb-3">
              질문 {answers.length + 1}
            </h3>
            <p className="text-purple-700 text-lg leading-relaxed">
              {currentQuestion}
            </p>
          </div>
        </div>
      )}

      {/* 답변 입력 */}
      <div className="mb-6">
        <textarea
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="답변을 자세히 적어주세요..."
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
          disabled={loading}
        />
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-gray-500">
            구체적으로 답변해주실수록 더 정확한 상담이 가능합니다
          </span>
          <span className="text-xs text-gray-400">
            {currentAnswer.length}/300
          </span>
        </div>
      </div>

      {/* 버튼들 */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleAnswerSubmit}
          disabled={loading || !currentAnswer.trim()}
          className="flex-1 px-6 py-3 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? '처리 중...' : '답변 완료'}
        </button>

        {showDirectOption && (
          <button
            onClick={handleDirectProceed}
            className="flex-1 px-6 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            바로 결과 받기
          </button>
        )}
      </div>

      <div className="mt-4 text-xs text-gray-500 text-center">
        추가 질문을 통해 더 개인화된 상담을 받으실 수 있습니다
      </div>
    </div>
  );
}
