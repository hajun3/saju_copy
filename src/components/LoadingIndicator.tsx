'use client';

interface LoadingIndicatorProps {
  state: string;
}

const loadingMessages = {
  'birth-input': '정보를 처리하고 있습니다...',
  'expert-selection': '전문가를 준비하고 있습니다...',
  'concern-input': '고민을 분석하고 있습니다...',
  'question-flow': '사주 정보를 분석하고 있습니다...',
  'generating-report': '나만의 맞춤 사주 리포트를 작성하고 있습니다...',
  'result-display': '결과를 준비하고 있습니다...',
  'chat-consultation': '답변을 생성하고 있습니다...'
};

export default function LoadingIndicator({ state }: LoadingIndicatorProps) {
  const message = loadingMessages[state as keyof typeof loadingMessages] || '처리 중입니다...';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="text-center">
        {/* 깔끔한 로딩 애니메이션 */}
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 rounded-full mb-4">
            <div className="w-6 h-6 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
          </div>
        </div>

        {/* 로딩 메시지 */}
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          {message}
        </h3>

        {/* 상태별 메시지 */}
        <div className="text-sm text-gray-600">
          {state === 'question-flow' && (
            <p>사주팔자 계산 및 오행 분석 중...</p>
          )}
          {state === 'generating-report' && (
            <p>AI가 맞춤 사주 해석을 작성하고 있습니다...</p>
          )}
          {state === 'chat-consultation' && (
            <p>질문 분석 및 답변 생성 중...</p>
          )}
        </div>
      </div>
    </div>
  );
}
