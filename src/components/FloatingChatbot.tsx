import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  X,
  Send,
  Bot,
  RotateCcw,
  Sparkles,
  ChevronDown,
  AlertCircle,
} from 'lucide-react';
import { ChatGraphVisual, ChatGraphData } from './ChatGraphVisual';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  chart?: ChatGraphData | null;
  timestamp: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'init-1',
  role: 'assistant',
  text: 'سلام و احترام. من پارسا هستم، دستیار هوشمند و مشاور مدیریت پروژه پارس. می‌توانید درباره استقرار دفاتر مدیریت پروژه (PMO)، سامانه جامع PMIS، کنترل زمان و هزینه یا دوره‌های آموزشی سوالات خود را مطرح کنید.',
  chart: {
    type: 'bar',
    title: 'خدمات اصلی مدیریت پروژه پارس',
    unit: 'درصد پوشش',
    data: [
      { name: 'استقرار PMO', value: 95 },
      { name: 'سامانه PMIS', value: 92 },
      { name: 'مدیریت سبد PPM', value: 88 },
      { name: 'آموزش سازمانی', value: 85 },
    ],
  },
  timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
};

const SUGGESTED_QUESTIONS = [
  'خدمات استقرار PMO چیست؟',
  'امکانات سامانه جامع PMIS',
  'شاخص‌های EVM و کنترل هزینه',
  'دوره‌های آموزشی سازمانی',
];

interface FloatingChatbotProps {
  onOpenConsultation?: () => void;
  theme?: 'light' | 'dark' | 'glass-blue';
}

export const FloatingChatbot: React.FC<FloatingChatbotProps> = ({
  onOpenConsultation,
  theme = 'light',
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen, messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Send conversation history to server-side Gemini endpoint
      const payload = {
        messages: newMessages.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          text: m.text,
        })),
      };

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'خطا در ارتباط با سرور');
      }

      // Sanitize bold markup and store chart
      const cleanReply = (data.reply || 'پاسخی دریافت نشد.')
        .replace(/\*\*(.*?)\*\*/g, '$1')
        .replace(/\*(.*?)\*/g, '$1');

      const botReply: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        text: cleanReply,
        chart: data.chart || null,
        timestamp: new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (err: any) {
      console.error('Chatbot error:', err);
      setError('متأسفانه در دریافت پاسخ مشکلی ایجاد شد. لطفاً دوباره تلاش کنید.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setError(null);
    setInputMessage('');
  };

  return (
    <div className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-50 flex flex-col items-start font-sans" dir="rtl">
      {/* 1. Chat Window Modal / Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[410px] h-[550px] max-h-[calc(100vh-6rem)] bg-white rounded-2xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden text-right"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-pink-600/90 text-white flex items-center justify-center shadow-xs">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-normal text-white flex items-center gap-1.5 leading-none">
                    <span>پارسا | دستیار هوشمند</span>
                    <Sparkles className="w-3 h-3 text-pink-400" />
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] font-normal text-slate-300">مشاور آنلاین مدیریت پروژه</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleResetChat}
                  title="گفتگوی جدید"
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="بستن پنجره"
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 bg-slate-50/60 text-xs">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {!isUser && (
                      <div className="w-6 h-6 rounded-lg bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}
                    <div
                      className={`max-w-[88%] rounded-2xl p-3 leading-relaxed shadow-2xs ${
                        isUser
                          ? 'bg-slate-900 text-white rounded-br-xs font-normal'
                          : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-xs font-normal'
                      }`}
                    >
                      <p className={`whitespace-pre-line text-xs font-normal ${isUser ? 'text-white' : 'text-slate-700'}`}>
                        {msg.text}
                      </p>

                      {/* Embedded Graph/Chart alongside the message */}
                      {msg.chart && <ChatGraphVisual chart={msg.chart} />}

                      <span
                        className={`block text-[9px] mt-1.5 font-normal text-left ${
                          isUser ? 'text-slate-400' : 'text-slate-400'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Loading Indicator */}
              {isLoading && (
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-lg bg-pink-100 text-pink-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" />
                  </div>
                  <div className="bg-white border border-slate-200/80 rounded-2xl rounded-bl-xs p-3 shadow-2xs flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-600 animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-600 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-600 animate-bounce [animation-delay:0.4s]"></span>
                    <span className="text-[11px] font-normal text-slate-500 mr-1.5">پارسا در حال تحلیل و آماده‌سازی گراف...</span>
                  </div>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-normal flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{error}</span>
                </div>
              )}

              {/* Suggested Questions (Shown when messages count is 1) */}
              {messages.length === 1 && !isLoading && (
                <div className="pt-2 space-y-1.5">
                  <span className="text-[10px] font-normal text-slate-400 block px-1">
                    پرسش‌های متداول همراه با گراف تحلیلی:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_QUESTIONS.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(q)}
                        className="text-[11px] font-normal text-slate-700 bg-white hover:bg-pink-50 hover:text-pink-700 hover:border-pink-200 border border-slate-200 rounded-lg px-2.5 py-1 transition-all text-right shadow-2xs"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Footer / Input Area */}
            <div className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                placeholder="از پارسا سوال بپرسید..."
                className="flex-1 px-3 py-2 text-xs font-normal rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent bg-slate-50/60 disabled:opacity-50 text-right text-slate-800"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputMessage.trim() || isLoading}
                className="p-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-colors shrink-0 shadow-xs"
                title="ارسال پیام"
              >
                <Send className="w-4 h-4 text-pink-400 rotate-180" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Floating Action Button (Bottom Left) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-13 h-13 rounded-full bg-slate-900 hover:bg-slate-800 text-white shadow-lg hover:shadow-xl border border-slate-700/60 transition-all duration-200 active:scale-95"
        title={isOpen ? 'بستن گفتگو با پارسا' : 'گفتگو با پارسا (دستیار هوشمند)'}
        aria-label="گفتگو با پارسا"
      >
        {/* Glow / Accent Ring */}
        <div
          className={`absolute inset-0 rounded-full transition-all pointer-events-none ${
            theme === 'glass-blue'
              ? 'bg-sky-500/30 shadow-[0_0_15px_rgba(56,189,248,0.4)]'
              : theme === 'dark'
              ? 'bg-pink-600/30 shadow-[0_0_15px_rgba(219,39,119,0.35)]'
              : 'bg-pink-600/20 group-hover:bg-pink-600/30'
          }`}
        ></div>

        {isOpen ? (
          <ChevronDown className="w-6 h-6 text-pink-400 transition-transform duration-200" />
        ) : (
          <div className="relative flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-pink-400" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-pink-500 border-2 border-slate-900"></span>
          </div>
        )}
      </button>
    </div>
  );
};

