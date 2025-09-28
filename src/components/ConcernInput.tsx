'use client';

import { useState } from 'react';
import { ExpertType } from '@/types/saju';
import { getSavedSajuSummary, hasSavedBirthDate } from '@/utils/storage';

interface ConcernInputProps {
  expertType: ExpertType;
  onSubmit: (concern: string) => void;
}

const expertInfo = {
  '재물운': {
    icon: '💰',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    examples: [
      '투자를 시작하려고 하는데 언제가 좋을까요?',
      '사업을 확장할 계획인데 성공할 수 있을까요?',
      '부동산 투자에 대한 조언이 필요해요',
      '재정 관리를 어떻게 해야 할지 모르겠어요'
    ]
  },
  '직업운': {
    icon: '💼',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    examples: [
      '이직을 고려 중인데 좋은 시기인가요?',
      '승진 기회가 올까요?',
      '창업을 하려고 하는데 성공할 수 있을까요?',
      '현재 직장에서 계속 일해야 할지 고민이에요'
    ]
  },
  '연애운': {
    icon: '💕',
    color: 'text-pink-600',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    examples: [
      '좋은 인연을 언제 만날 수 있을까요?',
      '현재 연인과의 관계가 어떻게 될까요?',
      '결혼 시기는 언제가 좋을까요?',
      '이별한 연인과 다시 만날 가능성이 있을까요?'
    ]
  },
  '건강운': {
    icon: '🌿',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-200',
    examples: [
      '건강 관리를 어떻게 해야 할까요?',
      '특별히 주의해야 할 질병이 있나요?',
      '다이어트나 운동을 시작하기 좋은 시기는?',
      '스트레스 관리 방법을 알고 싶어요'
    ]
  },
  '학업운': {
    icon: '📚',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-200',
    examples: [
      '시험 성적을 올리려면 어떻게 해야 할까요?',
      '진로 선택에 대한 조언이 필요해요',
      '유학이나 진학 계획이 있는데 성공할까요?',
      '공부에 집중이 안 되는데 해결 방법이 있을까요?'
    ]
  },
  '풍수지리': {
    icon: '🏠',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-200',
    examples: [
      '우리 집 방위가 좋은지 궁금해요',
      '이사할 때 어떤 방향이 좋을까요?',
      '사무실 자리 배치를 어떻게 하면 좋을까요?',
      '인테리어 색상을 어떻게 선택해야 할까요?'
    ]
  }
};

export default function ConcernInput({ expertType, onSubmit }: ConcernInputProps) {
  const [concern, setConcern] = useState('');
  const [selectedExample, setSelectedExample] = useState<string | null>(null);
  const savedSummary = getSavedSajuSummary();
  const hasSavedData = hasSavedBirthDate();
  
  const info = expertInfo[expertType];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (concern.trim().length < 10) {
      alert('고민을 10자 이상 자세히 적어주세요.');
      return;
    }

    onSubmit(concern.trim());
  };

  const handleExampleClick = (example: string) => {
    setConcern(example);
    setSelectedExample(example);
  };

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
          <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
            <span className="text-xl">{info.icon}</span>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            {expertType} 상담
          </h2>
          <p className="text-gray-600 text-sm">
            현재 고민이나 궁금한 점을 자세히 알려주세요
          </p>
        </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-900 mb-3">
            고민 내용 *
          </label>
          <textarea
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
            placeholder={`${expertType}와 관련된 고민을 구체적으로 적어주세요...`}
            rows={5}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 resize-none"
            maxLength={500}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-500">
              최소 10자 이상 입력해주세요
            </span>
            <span className="text-xs text-gray-400">
              {concern.length}/500
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3">
            예시 질문 (클릭하면 입력됩니다)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {info.examples.map((example, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleExampleClick(example)}
                className={`p-3 text-left text-sm rounded-lg border transition-all hover:shadow-md ${
                  selectedExample === example
                    ? `${info.bgColor} ${info.borderColor} ${info.color} border-2`
                    : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                }`}
              >
                {example}
              </button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <button
            type="submit"
            disabled={concern.trim().length < 10}
            className="w-full px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed active:scale-95"
          >
            상담 시작하기
          </button>
        </div>
      </form>

        <div className="mt-6 text-xs text-gray-500 text-center">
          <p>입력하신 내용은 개인화된 상담을 위해서만 사용됩니다.</p>
        </div>
      </div>
    </div>
  );
}

