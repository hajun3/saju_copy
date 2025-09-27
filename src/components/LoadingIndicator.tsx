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
    <div className="bg-white rounded-xl shadow-lg p-8">
      <div className="text-center">
        {/* 깔끔한 로딩 애니메이션 */}
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-full mb-4">
            <div className="text-2xl animate-bounce">🔮</div>
          </div>
        </div>

        {/* 로딩 메시지 */}
        <h3 className="text-lg font-medium text-gray-800 mb-6">
          {message}
        </h3>

        {/* 심플한 프로그레스 바 */}
        <div className="max-w-xs mx-auto mb-6">
          <div className="w-full bg-gray-100 rounded-full h-1">
            <div className="bg-gradient-to-r from-blue-400 to-indigo-500 h-1 rounded-full animate-pulse" 
                 style={{ width: '65%' }}></div>
          </div>
        </div>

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
