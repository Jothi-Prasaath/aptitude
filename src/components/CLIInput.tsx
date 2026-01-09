import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Terminal } from 'lucide-react';

interface CLIInputProps {
  onSubmit: (value: number) => void;
  maxQuestions: number;
}

export function CLIInput({ onSubmit, maxQuestions }: CLIInputProps) {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<string[]>([
    '$ Apti Sessions Test Mode',
    '$ ----------------------------------------',
    `$ Available questions: ${maxQuestions}`,
    '$ How many questions do you want to attempt?',
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    // Add user input to messages
    setMessages([...messages, `$ ${trimmedInput}`]);
    setInput('');
    setIsProcessing(true);

    // Validate input
    const num = parseInt(trimmedInput);
    
    setTimeout(() => {
      if (isNaN(num)) {
        setMessages(prev => [
          ...prev,
          '$ Error: Please enter a valid number 🔁',
          '$ How many questions do you want to attempt?'
        ]);
        setIsProcessing(false);
      } else if (num <= 0) {
        setMessages(prev => [
          ...prev,
          '$ Error: Number must be greater than 0 🔁',
          '$ How many questions do you want to attempt?'
        ]);
        setIsProcessing(false);
      } else if (num > maxQuestions) {
        setMessages(prev => [
          ...prev,
          `$ Error: Maximum ${maxQuestions} questions available 🔁`,
          '$ How many questions do you want to attempt?'
        ]);
        setIsProcessing(false);
      } else {
        setMessages(prev => [
          ...prev,
          `$ Loading ${num} question${num > 1 ? 's' : ''}...`,
          '$ Starting test in 3... 2... 1... 🚀'
        ]);
        setTimeout(() => {
          onSubmit(num);
        }, 1500);
      }
    }, 500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 backdrop-blur-md bg-black/40 border border-green-500/30 rounded-2xl overflow-hidden shadow-2xl flex flex-col font-mono"
    >
      {/* Terminal Header */}
      <div className="bg-gray-900/80 border-b border-green-500/30 px-4 py-3 flex items-center gap-3">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex items-center gap-2 text-green-400">
          <Terminal className="w-4 h-4" />
          <span className="text-sm">terminal@apti-sessions</span>
        </div>
      </div>

      {/* Terminal Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-2">
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="text-green-400 text-sm"
          >
            {msg}
          </motion.div>
        ))}
        
        {!isProcessing && (
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <span className="text-green-400 text-sm">$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 bg-transparent text-green-400 text-sm outline-none border-none placeholder-green-600"
              placeholder="Enter number..."
              autoComplete="off"
              disabled={isProcessing}
            />
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="text-green-400"
            >
              ▊
            </motion.span>
          </form>
        )}
        
        {isProcessing && (
          <motion.div
            animate={{ opacity: [0.5, 1] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="flex items-center gap-2 text-green-400 text-sm"
          >
            <span>$</span>
            <span>Processing...</span>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
    </motion.div>
  );
}
