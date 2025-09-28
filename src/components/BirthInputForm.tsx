'use client';

import { useState } from 'react';

interface BirthInputFormProps {
  onSubmit: (birthDate: Date) => void;
  initialBirthDate?: Date;
}

export default function BirthInputForm({ onSubmit, initialBirthDate }: BirthInputFormProps) {
  const [year, setYear] = useState(initialBirthDate ? initialBirthDate.getFullYear().toString() : '');
  const [month, setMonth] = useState(initialBirthDate ? (initialBirthDate.getMonth() + 1).toString() : '');
  const [day, setDay] = useState(initialBirthDate ? initialBirthDate.getDate().toString() : '');
  const [hour, setHour] = useState(initialBirthDate ? initialBirthDate.getHours().toString() : '');
  const [minute, setMinute] = useState(initialBirthDate ? initialBirthDate.getMinutes().toString() : '');
  const [errors, setErrors] = useState<string[]>([]);

  const validateForm = (): boolean => {
    const newErrors: string[] = [];

    // 년도 검증
    const yearNum = parseInt(year);
    if (!year || yearNum < 1900 || yearNum > new Date().getFullYear()) {
      newErrors.push('올바른 년도를 입력해주세요 (1900년 이후)');
    }

    // 월 검증
    const monthNum = parseInt(month);
    if (!month || monthNum < 1 || monthNum > 12) {
      newErrors.push('올바른 월을 입력해주세요 (1-12)');
    }

    // 일 검증
    const dayNum = parseInt(day);
    if (!day || dayNum < 1 || dayNum > 31) {
      newErrors.push('올바른 일을 입력해주세요 (1-31)');
    }

    // 시간 검증
    const hourNum = parseInt(hour);
    if (!hour || hourNum < 0 || hourNum > 23) {
      newErrors.push('올바른 시간을 입력해주세요 (0-23)');
    }

    // 분 검증
    const minuteNum = parseInt(minute);
    if (!minute || minuteNum < 0 || minuteNum > 59) {
      newErrors.push('올바른 분을 입력해주세요 (0-59)');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    const birthDate = new Date(
      parseInt(year),
      parseInt(month) - 1, // JavaScript Date는 0-based month
      parseInt(day),
      parseInt(hour),
      parseInt(minute)
    );

    onSubmit(birthDate);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="text-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          생년월일시 입력
        </h2>
        <p className="text-gray-600 text-sm">
          정확한 사주 분석을 위해 출생 정보를 입력해주세요
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                년도
              </label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="1990"
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-900"
                min="1900"
                max={new Date().getFullYear()}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                월
              </label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-900"
              >
                <option value="">선택</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}월
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                일
              </label>
              <input
                type="number"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                placeholder="15"
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-900"
                min="1"
                max="31"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                시간
              </label>
              <select
                value={hour}
                onChange={(e) => setHour(e.target.value)}
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-900"
              >
                <option value="">선택</option>
                {Array.from({ length: 24 }, (_, i) => (
                  <option key={i} value={i}>
                    {i.toString().padStart(2, '0')}시
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2">
                분
              </label>
              <select
                value={minute}
                onChange={(e) => setMinute(e.target.value)}
                className="w-full px-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-900"
              >
                <option value="">선택</option>
                {Array.from({ length: 60 }, (_, i) => (
                  <option key={i} value={i}>
                    {i.toString().padStart(2, '0')}분
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {errors.length > 0 && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4">
            <div className="flex items-start">
              <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                <span className="text-red-600 text-xs">⚠️</span>
              </div>
              <ul className="text-red-700 text-sm space-y-1 flex-1">
                {errors.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors active:scale-95"
        >
          다음 단계로
        </button>
      </form>

      <div className="mt-4 text-xs text-gray-500 text-center">
        <p>입력하신 개인정보는 사주 분석 목적으로만 사용되며, 저장되지 않습니다.</p>
      </div>
    </div>
  );
}

