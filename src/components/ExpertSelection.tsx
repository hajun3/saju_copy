'use client';

import { ExpertType } from '@/types/saju';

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
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        전문가 선택
      </h2>
      
      <p className="text-gray-600 mb-8 text-center">
        어떤 분야의 상담을 받고 싶으신가요?
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experts.map((expert) => (
          <button
            key={expert.type}
            onClick={() => onSelect(expert.type)}
            className="group relative overflow-hidden rounded-xl p-6 text-left transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${expert.color} opacity-90 group-hover:opacity-100 transition-opacity`} />
            
            <div className="relative z-10 text-white">
              <div className="text-3xl mb-3">{expert.icon}</div>
              <h3 className="text-lg font-bold mb-2">{expert.title}</h3>
              <p className="text-sm opacity-90 leading-relaxed">
                {expert.description}
              </p>
            </div>

            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
          </button>
        ))}
      </div>

      <div className="mt-8 text-center">
        <p className="text-sm text-gray-500">
          선택한 분야의 전문 AI가 맞춤형 상담을 제공합니다
        </p>
      </div>
    </div>
  );
}

