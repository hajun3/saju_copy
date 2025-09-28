'use client';

import { ExpertType } from '@/types/saju';
import { getSavedSajuSummary, hasSavedBirthDate } from '@/utils/storage';

interface ExpertSelectionProps {
  onSelect: (expertType: ExpertType) => void;
}

const experts: Array<{
  type: ExpertType;
  title: string;
  description: string;
  icon: string;
  color: string;
}> = [
  {
    type: '재물운',
    title: '재물운 전문가',
    description: '투자, 사업, 재테크 등 금전과 관련된 운세를 분석합니다',
    icon: '💰',
    color: 'from-green-400 to-green-600'
  },
  {
    type: '직업운',
    title: '직업운 전문가', 
    description: '적성, 승진, 이직, 창업 등 직업과 관련된 운세를 분석합니다',
    icon: '💼',
    color: 'from-blue-400 to-blue-600'
  },
  {
    type: '연애운',
    title: '연애운 전문가',
    description: '연애, 결혼, 궁합 등 사랑과 관련된 운세를 분석합니다',
    icon: '💕',
    color: 'from-pink-400 to-pink-600'
  },
  {
    type: '건강운',
    title: '건강운 전문가',
    description: '체질, 건강관리, 질병 예방 등 건강과 관련된 운세를 분석합니다',
    icon: '🌿',
    color: 'from-emerald-400 to-emerald-600'
  },
  {
    type: '학업운',
    title: '학업운 전문가',
    description: '학습, 시험, 진학, 진로 등 학업과 관련된 운세를 분석합니다',
    icon: '📚',
    color: 'from-indigo-400 to-indigo-600'
  },
  {
    type: '풍수지리',
    title: '풍수지리 전문가',
    description: '주거, 사무실, 매장 등 공간의 기운과 방위를 분석합니다',
    icon: '🏔️',
    color: 'from-amber-400 to-orange-600'
  }
];

export default function ExpertSelection({ onSelect }: ExpertSelectionProps) {
  const savedSummary = getSavedSajuSummary();
  const hasSavedData = hasSavedBirthDate();

  return (
    <div className="space-y-4">
      {/* 저장된 사주 정보 표시 */}
      {hasSavedData && savedSummary && (
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <div className="flex items-start">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
              <span className="text-blue-600 text-sm">📅</span>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-medium text-blue-900 mb-2">저장된 사주 정보</h3>
              <pre className="text-blue-800 text-xs whitespace-pre-line font-mono leading-relaxed">
                {savedSummary}
              </pre>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="text-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            전문가 선택
          </h2>
          <p className="text-gray-600 text-sm">
            어떤 분야의 상담을 받고 싶으신가요?
          </p>
        </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {experts.map((expert) => (
          <button
            key={expert.type}
            onClick={() => onSelect(expert.type)}
            className="group relative overflow-hidden rounded-2xl p-4 text-center transition-all duration-200 hover:scale-[0.98] active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 bg-gray-50 hover:bg-gray-100"
          >
            <div className="text-2xl mb-2">{expert.icon}</div>
            <h3 className="text-sm font-medium text-gray-900 mb-1">{expert.title}</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              {expert.description}
            </p>
          </button>
        ))}
      </div>

        <div className="text-center">
          <p className="text-xs text-gray-500">
            선택한 분야의 전문 AI가 맞춤형 상담을 제공합니다
          </p>
        </div>
      </div>
    </div>
  );
}

