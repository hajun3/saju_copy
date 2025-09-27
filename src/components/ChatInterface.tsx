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
    <div className="bg-white rounded-xl shadow-lg overflow-hidden h-[600px] flex flex-col">
      {/* 헤더 */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={onBack}
              className="mr-3 p-1 hover:bg-white hover:bg-opacity-20 rounded transition-colors"
            >
              ←
            </button>
            <div>
              <h2 className="text-lg font-semibold">AI 사주 상담사</h2>
              <p className="text-sm opacity-90">추가 질문에 답변해드립니다</p>
            </div>
          </div>
          <div className="text-2xl">🔮</div>
        </div>
      </div>

      {/* 메시지 영역 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg p-3 ${
                message.isUser
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <div className="whitespace-pre-wrap">{message.message}</div>
              <div
                className={`text-xs mt-2 ${
                  message.isUser ? 'text-purple-200' : 'text-gray-500'
                }`}
              >
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 rounded-lg p-3">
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
        <div className="px-4 py-2 bg-gray-50 border-t">
          <div className="text-xs text-gray-600 mb-2">추천 질문:</div>
          <div className="flex flex-wrap gap-2">
            {suggestedQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => handleSuggestedQuestionClick(question)}
                className="text-xs px-3 py-1 bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 입력 영역 */}
      <div className="p-4 border-t">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            placeholder="궁금한 점을 질문해보세요..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !currentMessage.trim()}
            className="px-6 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? '...' : '전송'}
          </button>
        </form>
      </div>
    </div>
  );
}
