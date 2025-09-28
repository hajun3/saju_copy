'use client';

import { useState, useRef, useEffect } from 'react';

interface ChatMessage {
  id: string;
  message: string;
  isUser: boolean;
  timestamp: Date;
  suggestedQuestions?: string[];
}

interface ChatInterfaceProps {
  transactionId: string;
  sajuData: Record<string, unknown>;
  finalReport: string;
  dialogueHistory: Record<string, unknown>;
  onBack: () => void;
}

export default function ChatInterface({
  transactionId,
  sajuData,
  finalReport,
  dialogueHistory,
  onBack
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 초기 환영 메시지
    const welcomeMessage: ChatMessage = {
      id: 'welcome',
      message: '안녕하세요! 사주 리포트에 대해 궁금한 점이 있으시면 언제든 질문해주세요. 😊',
      isUser: false,
      timestamp: new Date(),
      suggestedQuestions: [
        '리포트에서 가장 중요한 포인트는 무엇인가요?',
        '현재 상황에서 가장 주의해야 할 점은?',
        '좋은 기회는 언제 올까요?'
      ]
    };
    setMessages([welcomeMessage]);
    setSuggestedQuestions(welcomeMessage.suggestedQuestions || []);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async (messageText: string) => {
    if (!messageText.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      message: messageText.trim(),
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat-consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionId,
          sajuData,
          finalReport,
          dialogueHistory,
          currentQuestion: messageText.trim(),
          chatHistory: messages.map(msg => ({
            message: msg.message,
            isUser: msg.isUser,
            timestamp: msg.timestamp
          }))
        })
      });

      if (!response.ok) {
        throw new Error('응답을 받는데 실패했습니다.');
      }

      const result = await response.json();

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: result.response,
        isUser: false,
        timestamp: new Date(),
        suggestedQuestions: result.suggestedQuestions
      };

      setMessages(prev => [...prev, aiMessage]);
      setSuggestedQuestions(result.suggestedQuestions || []);

    } catch {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: '죄송합니다. 일시적인 오류가 발생했습니다. 다시 시도해 주세요.',
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(currentMessage);
  };

  const handleSuggestedQuestionClick = (question: string) => {
    sendMessage(question);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden h-[70vh] sm:h-[600px] flex flex-col">
      {/* 헤더 */}
      <div className="bg-gray-50 border-b border-gray-100 p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="mr-2 p-2 hover:bg-gray-100 rounded-lg transition-colors sm:mr-3"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <h2 className="text-base font-medium text-gray-900 sm:text-lg">AI 사주 상담사</h2>
              <p className="text-xs text-gray-600 sm:text-sm">추가 질문에 답변해드립니다</p>
            </div>
          </div>
          <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center sm:w-8 sm:h-8">
            <span className="text-base sm:text-lg">🔮</span>
          </div>
        </div>
      </div>

      {/* 메시지 영역 */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 sm:p-4 sm:space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-3 ${
                message.isUser
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-900'
              }`}
            >
              <div className="whitespace-pre-wrap text-sm">{message.message}</div>
              <div
                className={`text-xs mt-2 ${
                  message.isUser ? 'text-blue-200' : 'text-gray-500'
                }`}
              >
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-2xl p-3">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 추천 질문 */}
      {suggestedQuestions.length > 0 && !loading && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100">
          <div className="text-xs text-gray-600 mb-2">추천 질문:</div>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleSuggestedQuestionClick(question)}
                className="text-xs px-3 py-2 bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors active:scale-95"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 입력 영역 */}
      <div className="p-3 border-t border-gray-100 sm:p-4">
        <form onSubmit={handleSubmit} className="flex space-x-2 sm:space-x-3">
          <input
            type="text"
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            placeholder="궁금한 점을 질문해보세요..."
            className="flex-1 px-3 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-sm sm:px-4 sm:text-base"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !currentMessage.trim()}
            className="px-4 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed active:scale-95 text-sm sm:px-6 sm:text-base"
          >
            {loading ? '...' : '전송'}
          </button>
        </form>
      </div>
    </div>
  );
}

