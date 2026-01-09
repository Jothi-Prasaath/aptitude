import React, { useState, useRef, useEffect } from 'react';
import { Send, Clock, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { Question } from '../App';

interface ChatMessage {
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  isCorrect?: boolean;
  timeTaken?: number;
}

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  currentQuestion: Question | null;
  questionNumber: number;
  totalQuestions: number;
}

export function ChatInterface({
  messages,
  onSendMessage,
  currentQuestion,
  questionNumber,
  totalQuestions,
}: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const [selectedOption, setSelectedOption] = useState<string>('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [timer, setTimer] = useState(0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (currentQuestion) {
      setTimer(0);
      const interval = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [currentQuestion, questionNumber]);

  const handleSend = () => {
    const message = selectedOption || input.trim();
    if (message) {
      onSendMessage(message);
      setInput('');
      setSelectedOption('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    setTimeout(() => {
      onSendMessage(option);
      setSelectedOption('');
    }, 200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600/30 to-blue-600/30 border-b border-white/10 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold">Apti AI Assistant</h3>
              <p className="text-gray-300 text-xs">Your space companion 🚀</p>
            </div>
          </div>
          {currentQuestion && (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/10">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span className="text-white text-sm font-mono">{timer}s</span>
              </div>
              <div className="text-gray-300 text-sm">
                {questionNumber}/{totalQuestions}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.type === 'user'
                    ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white'
                    : message.isCorrect === true
                    ? 'bg-gradient-to-br from-green-600/30 to-emerald-600/30 text-white border border-green-500/50'
                    : message.isCorrect === false
                    ? 'bg-gradient-to-br from-red-600/30 to-orange-600/30 text-white border border-red-500/50'
                    : 'bg-white/10 text-gray-100 border border-white/10'
                }`}
              >
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
                <span className="text-xs opacity-70 mt-2 block">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      {/* MCQ Options */}
      {currentQuestion && currentQuestion.options && (
        <div className="px-6 pb-4">
          <div className="grid grid-cols-1 gap-2">
            {currentQuestion.options.map((option, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOptionClick(option)}
                className={`p-4 rounded-xl text-left transition-all flex items-center gap-3 ${
                  selectedOption === option
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                    : 'bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 hover:border-white/30'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm ${
                    selectedOption === option
                      ? 'bg-white/20'
                      : 'bg-gradient-to-br from-purple-500 to-pink-500'
                  }`}
                >
                  {String.fromCharCode(65 + index)}
                </div>
                <span>{option}</span>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* Input Area */}
      {!currentQuestion?.options && (
        <div className="border-t border-white/10 p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your answer..."
              className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/50 transition-all"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!input.trim()}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send
            </motion.button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
