'use client';

import { useState } from 'react';
import { ExpertType } from '@/types/saju';

interface ResultDisplayProps {
  report: string;
  expertType: ExpertType;
  onStartChat: () => void;
  onRestart: () => void;
  canStartChat?: boolean;
}

export default function ResultDisplay({ 
  report, 
  expertType, 
  onStartChat, 
  onRestart,
  canStartChat = true
}: ResultDisplayProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const expertInfo = {
    '재물운': { icon: '💰', color: 'text-green-600', bgColor: 'bg-green-50' },
    '직업운': { icon: '💼', color: 'text-blue-600', bgColor: 'bg-blue-50' },
    '연애운': { icon: '💕', color: 'text-pink-600', bgColor: 'bg-pink-50' },
    '건강운': { icon: '🌿', color: 'text-emerald-600', bgColor: 'bg-emerald-50' },
    '학업운': { icon: '📚', color: 'text-indigo-600', bgColor: 'bg-indigo-50' },
    '풍수지리': { icon: '🏔️', color: 'text-amber-600', bgColor: 'bg-amber-50' }
  };

  const info = expertInfo[expertType];

  // 마크다운을 HTML로 간단 변환
  const formatReport = (text: string) => {
    return text
      .replace(/^### (.*$)/gm, '<h3 class="text-lg font-bold text-gray-800 mt-6 mb-3">$1</h3>')
      .replace(/^## (.*$)/gm, '<h2 class="text-xl font-bold text-gray-800 mt-8 mb-4">$1</h2>')
      .replace(/^# (.*$)/gm, '<h1 class="text-2xl font-bold text-gray-800 mt-8 mb-4">$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
      .replace(/^- (.*$)/gm, '<li class="ml-4 mb-1">• $1</li>')
      .replace(/\n\n/g, '</p><p class="mb-4">')
      .replace(/^(.+)$/gm, '<p class="mb-4">$1</p>')
      .replace(/<p class="mb-4"><h/g, '<h')
      .replace(/<\/h([1-6])><\/p>/g, '</h$1>');
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${info.bgColor} border-2 border-gray-200 mb-4`}>
            <span className="text-2xl">{info.icon}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {expertType} 상담 결과
          </h1>
          <p className="text-gray-600">
            전문 AI가 분석한 맞춤형 사주 리포트입니다
          </p>
        </div>
      </div>

      {/* 리포트 내용 */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">상세 분석 리포트</h2>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm text-purple-600 hover:text-purple-700 font-medium"
            >
              {isExpanded ? '접기' : '전체 보기'}
            </button>
          </div>

          <div className={`prose prose-sm max-w-none ${!isExpanded ? 'max-h-96 overflow-hidden' : ''}`}>
            <div 
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: formatReport(report) }}
            />
          </div>

          {!isExpanded && (
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent pointer-events-none"></div>
          )}
        </div>

        {!isExpanded && (
          <div className="px-6 pb-6">
            <button
              onClick={() => setIsExpanded(true)}
              className="w-full py-2 text-purple-600 hover:text-purple-700 font-medium text-sm border border-purple-200 rounded-lg hover:bg-purple-50 transition-colors"
            >
              전체 리포트 보기
            </button>
          </div>
        )}
      </div>

      {/* 액션 버튼들 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">다음 단계</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {canStartChat ? (
            <button
              onClick={onStartChat}
              className="flex items-center justify-center px-6 py-4 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors"
            >
              <span className="mr-2">💬</span>
              추가 상담하기
            </button>
          ) : (
            <div className="flex items-center justify-center px-6 py-4 bg-gray-300 text-gray-500 font-medium rounded-lg cursor-not-allowed">
              <span className="mr-2">💬</span>
              추가 상담 불가
              <div className="ml-2 group relative">
                <span className="text-xs cursor-help">ℹ️</span>
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-gray-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  완전한 사주 분석 후 이용 가능
                </div>
              </div>
            </div>
          )}

          <button
            onClick={onRestart}
            className="flex items-center justify-center px-6 py-4 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
          >
            <span className="mr-2">🔄</span>
            새로운 상담 시작
          </button>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            {canStartChat 
              ? '추가 상담에서는 리포트 내용에 대해 더 자세히 질문하실 수 있습니다'
              : '추가 상담을 원하시면 처음부터 완전한 사주 분석을 진행해주세요'
            }
          </p>
        </div>
      </div>

      {/* 공유 및 저장 */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">리포트 활용</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => {
              const element = document.createElement('a');
              const file = new Blob([report], { type: 'text/plain' });
              element.href = URL.createObjectURL(file);
              element.download = `${expertType}_사주상담_${new Date().toISOString().split('T')[0]}.txt`;
              document.body.appendChild(element);
              element.click();
              document.body.removeChild(element);
            }}
            className="flex items-center justify-center px-4 py-3 bg-blue-50 text-blue-700 font-medium rounded-lg hover:bg-blue-100 transition-colors"
          >
            <span className="mr-2">📄</span>
            텍스트 저장
          </button>

          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: `${expertType} 사주 상담 결과`,
                  text: report.substring(0, 200) + '...',
                });
              } else {
                navigator.clipboard.writeText(report);
                alert('리포트가 클립보드에 복사되었습니다.');
              }
            }}
            className="flex items-center justify-center px-4 py-3 bg-green-50 text-green-700 font-medium rounded-lg hover:bg-green-100 transition-colors"
          >
            <span className="mr-2">📤</span>
            공유하기
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center justify-center px-4 py-3 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span className="mr-2">🖨️</span>
            인쇄하기
          </button>
        </div>
      </div>
    </div>
  );
}

