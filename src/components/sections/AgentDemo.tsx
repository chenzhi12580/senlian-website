import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, AlertCircle } from 'lucide-react';
import SectionHeader from '../layout/SectionHeader';
import { sendAgentMessage } from '../../services/agentService';
import type { AgentMessage } from '../../types';

const AgentDemo: React.FC = () => {
  const [messages, setMessages] = useState<AgentMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: AgentMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await sendAgentMessage(input.trim());
      if (response.success && response.data) {
        setMessages((prev) => [...prev, response.data]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content: '抱歉，演示系统暂时无法回复。请稍后再试。',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionHeader
          badge="即将开放"
          title="企业智能体体验即将开放"
          subtitle="未来将接入森联智能体演示系统，可体验企业知识库问答、文档处理助手、客服助手、流程自动化助手等能力"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto"
        >
          {/* 占位提示 */}
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-sm font-medium px-4 py-3 rounded-xl mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            当前为演示占位，未来可接入真实智能体 API
          </div>

          {/* 聊天区域 */}
          <div className="bg-white rounded-2xl border border-sen-cool-200/60 overflow-hidden shadow-sm">
            {/* 消息列表 */}
            <div className="h-80 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 && (
                <div className="text-center text-sen-cool-400 text-sm py-12">
                  <Bot className="w-10 h-10 mx-auto mb-3 text-sen-cool-300" />
                  <p>输入问题，体验森联AI助手演示</p>
                </div>
              )}
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        msg.role === 'user'
                          ? 'bg-sen-primary-600 text-white'
                          : 'bg-sen-cool-100 text-sen-cool-600'
                      }`}
                    >
                      {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                    </div>
                    <div
                      className={`max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-sen-primary-600 text-white'
                          : 'bg-sen-cool-50 text-sen-cool-700'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sen-cool-100 text-sen-cool-600 flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-sen-cool-50 rounded-xl px-4 py-3 text-sm text-sen-cool-400">
                    <span className="inline-flex gap-1">
                      <span className="animate-bounce" style={{ animationDelay: '0ms' }}>·</span>
                      <span className="animate-bounce" style={{ animationDelay: '150ms' }}>·</span>
                      <span className="animate-bounce" style={{ animationDelay: '300ms' }}>·</span>
                    </span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* 输入区 */}
            <div className="border-t border-sen-cool-200/60 p-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="输入您想了解的问题..."
                  className="flex-1 bg-sen-cool-50 rounded-xl px-4 py-2.5 text-sm text-sen-cool-700 placeholder:text-sen-cool-400 focus:outline-none focus:ring-2 focus:ring-sen-primary-500/30 transition-all"
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="inline-flex items-center justify-center bg-sen-primary-600 text-white w-10 h-10 rounded-xl hover:bg-sen-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  <Send className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AgentDemo;
