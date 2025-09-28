'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { ExpertType } from '@/types/saju';
import { saveSajuBirthDate, getSajuBirthDate, clearSajuData, hasSavedBirthDate, getSavedBirthDateSummary, getSavedSajuSummary, saveSajuData } from '@/utils/storage';
import BirthInputForm from '@/components/BirthInputForm';
import ExpertSelection from '@/components/ExpertSelection';
import ConcernInput from '@/components/ConcernInput';
import QuestionFlow from '@/components/QuestionFlow';
import ResultDisplay from '@/components/ResultDisplay';
import ChatInterface from '@/components/ChatInterface';
import LoadingIndicator from '@/components/LoadingIndicator';

type AppState = 
  | 'birth-input'
  | 'expert-selection' 
  | 'concern-input'
  | 'question-flow'
  | 'generating-report'
  | 'result-display'
  | 'chat-consultation';

interface AppData {
  transactionId: string;
  birthDate?: Date;
  expertType?: ExpertType;
  initialConcern?: string;
  sajuData?: Record<string, unknown>;
  dialogueHistory?: Record<string, unknown>;
  finalReport?: string;
}

export default function Home() {
  const _router = useRouter();
  const [state, setState] = useState<AppState>('birth-input');
  const [stateHistory, setStateHistory] = useState<AppState[]>(['birth-input']);
  const [appData, setAppData] = useState<AppData>({
    transactionId: uuidv4()
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSavedDataPrompt, setShowSavedDataPrompt] = useState(false);

  // 페이지 로드 시 초기 설정
  useEffect(() => {
    // 초기 브라우저 히스토리 설정
    if (!window.history.state) {
      window.history.replaceState(
        { 
          appState: 'birth-input', 
          stateHistory: ['birth-input'] 
        }, 
        '', 
        '#birth-input'
      );
    }
    
    // 저장된 생년월일 확인
    if (hasSavedBirthDate()) {
      setShowSavedDataPrompt(true);
    }
  }, []);

  // 브라우저 히스토리 관리
  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.appState) {
        const previousState = event.state.appState as AppState;
        const previousHistory = event.state.stateHistory as AppState[];
        
        setState(previousState);
        setStateHistory(previousHistory);
      } else if (stateHistory.length > 1) {
        // 브라우저 뒤로 가기 시 이전 상태로 이동
        goBack();
      }
    };

    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [stateHistory]); // eslint-disable-line react-hooks/exhaustive-deps

  const navigateToState = (newState: AppState) => {
    const newHistory = [...stateHistory, newState];
    setStateHistory(newHistory);
    setState(newState);
    
    // 브라우저 히스토리에 상태 추가
    window.history.pushState(
      { 
        appState: newState, 
        stateHistory: newHistory 
      }, 
      '', 
      `#${newState}`
    );
  };

  const goBack = () => {
    if (stateHistory.length > 1) {
      const newHistory = [...stateHistory];
      newHistory.pop(); // 현재 상태 제거
      const previousState = newHistory[newHistory.length - 1];
      setStateHistory(newHistory);
      setState(previousState);
      
      // 브라우저 히스토리 업데이트
      window.history.replaceState(
        { 
          appState: previousState, 
          stateHistory: newHistory 
        }, 
        '', 
        `#${previousState}`
      );
    }
  };

  const loadSavedBirthDate = () => {
    const savedBirthDate = getSajuBirthDate();
    if (savedBirthDate) {
      const newAppData: AppData = {
        transactionId: uuidv4(),
        birthDate: savedBirthDate
      };
      
      setAppData(newAppData);
      
      // 전문가 선택 화면으로 바로 이동
      const newHistory: AppState[] = ['birth-input', 'expert-selection'];
      setStateHistory(newHistory);
      setState('expert-selection');
      
      // 브라우저 히스토리 업데이트
      window.history.pushState(
        { 
          appState: 'expert-selection', 
          stateHistory: newHistory 
        }, 
        '', 
        '#expert-selection'
      );
    }
    setShowSavedDataPrompt(false);
  };

  const startFresh = () => {
    clearSajuData();
    setShowSavedDataPrompt(false);
  };

  const handleBirthSubmit = (birthDate: Date) => {
    const newData = { ...appData, birthDate };
    setAppData(newData);
    saveSajuBirthDate(birthDate);
    navigateToState('expert-selection');
  };

  const handleExpertSelect = (expertType: ExpertType) => {
    const newData = { ...appData, expertType };
    setAppData(newData);
    navigateToState('concern-input');
  };

  const handleConcernSubmit = (concern: string) => {
    const newData = { ...appData, initialConcern: concern };
    setAppData(newData);
    navigateToState('question-flow');
  };

  const handleQuestionFlowComplete = (dialogueHistory: Record<string, unknown>, sajuData: Record<string, unknown>) => {
    const newData = { ...appData, dialogueHistory, sajuData };
    setAppData(newData);
    
    // 사주 데이터를 로컬 스토리지에 저장
    if (appData.birthDate && sajuData.bazi) {
      try {
        const bazi = sajuData.bazi as Record<string, { stem: string; branch: string }>;
        saveSajuData(appData.birthDate, {
          year: { stem: bazi.year.stem, branch: bazi.year.branch },
          month: { stem: bazi.month.stem, branch: bazi.month.branch },
          day: { stem: bazi.day.stem, branch: bazi.day.branch },
          hour: { stem: bazi.hour.stem, branch: bazi.hour.branch },
          dayMaster: sajuData.dayMaster as string,
          strength: sajuData.strength as "신강" | "신약"
        });
      } catch (error) {
        console.warn('사주 데이터 저장 실패:', error);
      }
    }
    
    navigateToState('generating-report');
    generateFinalReport(dialogueHistory, sajuData, newData);
  };

  const generateFinalReport = async (dialogueHistory: Record<string, unknown>, sajuData: Record<string, unknown>, currentAppData?: AppData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionId: appData.transactionId,
          sajuData,
          dialogueHistory,
          expertType: appData.expertType
        })
      });

      if (!response.ok) {
        throw new Error('리포트 생성에 실패했습니다.');
      }

      const result = await response.json();
      const baseData = currentAppData || appData;
      const newData = { ...baseData, finalReport: result.report };
      setAppData(newData);
      navigateToState('result-display');
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleStartChat = () => {
    // 추가 상담에 필요한 데이터가 모두 있는지 확인
    if (!appData.sajuData || !appData.dialogueHistory) {
      // 데이터가 부족하면 사용자에게 알림
      setError('추가 상담을 위해서는 먼저 완전한 사주 분석이 필요합니다. 새로운 상담을 시작해주세요.');
      return;
    }
    navigateToState('chat-consultation');
  };

  const handleRestart = () => {
    setAppData({ transactionId: uuidv4() });
    setStateHistory(['birth-input']);
    setState('birth-input');
    setError(null);
    
    // 브라우저 히스토리 초기화
    window.history.replaceState(
      { 
        appState: 'birth-input', 
        stateHistory: ['birth-input'] 
      }, 
      '', 
      '#birth-input'
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-sm mx-auto px-4 py-6 sm:max-w-md sm:px-6">
        <header className="text-center mb-6">
          <h1 className="text-xl font-semibold text-gray-900 mb-2 sm:text-2xl">
            사주 상담
          </h1>
          <p className="text-sm text-gray-600 leading-relaxed sm:text-base">
            AI가 당신의 사주를 분석하고<br />맞춤형 조언을 제공합니다
          </p>
        </header>

        <main>
          {/* 저장된 데이터 프롬프트 */}
          {showSavedDataPrompt && (
            <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
              <div className="text-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 text-xl">💾</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  저장된 사주 정보
                </h3>
                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <pre className="text-gray-700 text-sm whitespace-pre-line font-mono">
                    {getSavedSajuSummary() || getSavedBirthDateSummary()}
                  </pre>
                </div>
                <p className="text-gray-600 text-sm">
                  이 정보로 새로운 상담을 시작하시겠습니까?
                </p>
              </div>
              <div className="space-y-3">
                <button
                  onClick={loadSavedBirthDate}
                  className="w-full py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors active:scale-95"
                >
                  저장된 정보로 시작하기
                </button>
                <button
                  onClick={startFresh}
                  className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors active:scale-95"
                >
                  새로 시작하기
                </button>
              </div>
            </div>
          )}

          {/* 뒤로 가기 버튼 */}
          {stateHistory.length > 1 && state !== 'birth-input' && !loading && !showSavedDataPrompt && (
            <div className="mb-6">
              <button
                onClick={goBack}
                className="flex items-center px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors active:scale-95"
              >
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                이전
              </button>
            </div>
          )}

          {error && (
            <div className="bg-red-50 rounded-2xl p-4 mb-6 border border-red-100">
              <div className="flex items-start">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-red-600 text-sm">⚠️</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-red-900 font-medium text-sm">오류가 발생했습니다</h3>
                  <p className="text-red-700 text-sm mt-1">{error}</p>
                  <button
                    onClick={handleRestart}
                    className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors active:scale-95 text-sm font-medium"
                  >
                    다시 시작하기
                  </button>
                </div>
              </div>
            </div>
          )}

          {loading && <LoadingIndicator state={state} />}

          {!loading && !showSavedDataPrompt && (
            <>
              {state === 'birth-input' && (
                <BirthInputForm 
                  onSubmit={handleBirthSubmit} 
                  initialBirthDate={appData.birthDate}
                />
              )}

              {state === 'expert-selection' && (
                <ExpertSelection onSelect={handleExpertSelect} />
              )}

              {state === 'concern-input' && (
                <ConcernInput 
                  expertType={appData.expertType!}
                  onSubmit={handleConcernSubmit} 
                />
              )}

              {state === 'question-flow' && (
                <QuestionFlow
                  transactionId={appData.transactionId}
                  birthDate={appData.birthDate!}
                  expertType={appData.expertType!}
                  initialConcern={appData.initialConcern!}
                  onComplete={handleQuestionFlowComplete}
                />
              )}

              {state === 'result-display' && appData.finalReport && (
                <ResultDisplay
                  report={appData.finalReport}
                  expertType={appData.expertType!}
                  onStartChat={handleStartChat}
                  onRestart={handleRestart}
                  canStartChat={!!(appData.sajuData && appData.dialogueHistory)}
                />
              )}

              {state === 'chat-consultation' && appData.sajuData && appData.dialogueHistory && appData.finalReport && (
                <ChatInterface
                  transactionId={appData.transactionId}
                  sajuData={appData.sajuData}
                  finalReport={appData.finalReport}
                  dialogueHistory={appData.dialogueHistory}
                  onBack={() => navigateToState('result-display')}
                />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}