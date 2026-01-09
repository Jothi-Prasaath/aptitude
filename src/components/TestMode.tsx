import React, { useState, useEffect } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { motion } from 'motion/react';
import type { Question } from '../App';
import { ChatInterface } from './ChatInterface';
import { ScoreDisplay } from './ScoreDisplay';
import { CLIInput } from './CLIInput';

interface TestModeProps {
  questions: Question[];
  onComplete: () => void;
  onBack: () => void;
}

interface ChatMessage {
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
  isCorrect?: boolean;
  timeTaken?: number;
}

export function TestMode({ questions, onComplete, onBack }: TestModeProps) {
  const [numQuestions, setNumQuestions] = useState<number | null>(null);
  const [step, setStep] = useState<'input-count' | 'testing' | 'results'>('input-count');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedQuestions, setSelectedQuestions] = useState<Question[]>([]);
  const [startTime, setStartTime] = useState<number>(0);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<Array<{ correct: boolean; time: number }>>([]);

  const handleNumQuestionsSubmit = (num: number) => {
    setNumQuestions(num);
    // Randomly select questions
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, num);
    setSelectedQuestions(selected);
    setStep('testing');
    setStartTime(Date.now());

    // Initialize chat with first question
    const firstQuestion = selected[0];
    setMessages([
      {
        type: 'bot',
        content: `Great! Starting your test with ${num} question${num > 1 ? 's' : ''}. Let's go! 🚀`,
        timestamp: new Date(),
      },
      {
        type: 'bot',
        content: `Question 1/${num}:\n\n${firstQuestion.question}`,
        timestamp: new Date(),
      },
    ]);
  };

  const handleAnswer = (answer: string) => {
    const currentQuestion = selectedQuestions[currentQuestionIndex];
    const endTime = Date.now();
    const timeTaken = (endTime - startTime) / 1000;
    const isCorrect = answer.trim() === currentQuestion.correctAnswer.trim();

    if (isCorrect) {
      setScore(score + 1);
    }

    setAnswers([...answers, { correct: isCorrect, time: timeTaken }]);

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        type: 'user',
        content: answer,
        timestamp: new Date(),
      },
    ]);

    // Add bot response
    setTimeout(() => {
      const feedback = isCorrect
        ? `✨ Correct! You solved it in ${timeTaken.toFixed(2)}s. Great job! 🎉`
        : `❌ Wrong! The correct answer was "${currentQuestion.correctAnswer}". Time taken: ${timeTaken.toFixed(
            2
          )}s. Keep going! 💪`;

      setMessages((prev) => [
        ...prev,
        {
          type: 'bot',
          content: feedback,
          timestamp: new Date(),
          isCorrect,
          timeTaken,
        },
      ]);

      // Move to next question or show results
      if (currentQuestionIndex + 1 < selectedQuestions.length) {
        setTimeout(() => {
          const nextQuestion = selectedQuestions[currentQuestionIndex + 1];
          setMessages((prev) => [
            ...prev,
            {
              type: 'bot',
              content: `Question ${currentQuestionIndex + 2}/${numQuestions}:\n\n${
                nextQuestion.question
              }`,
              timestamp: new Date(),
            },
          ]);
          setCurrentQuestionIndex(currentQuestionIndex + 1);
          setStartTime(Date.now());
        }, 1500);
      } else {
        // Test complete
        setTimeout(() => {
          setMessages((prev) => [
            ...prev,
            {
              type: 'bot',
              content: `🎊 Test Complete! Your final score is ${
                isCorrect ? score + 1 : score
              }/${numQuestions}. Amazing work! 🌟`,
              timestamp: new Date(),
            },
          ]);
          setStep('results');
        }, 1500);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full h-[90vh] flex flex-col">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="mb-4 flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </motion.button>

        {step === 'input-count' && (
          <CLIInput 
            onSubmit={handleNumQuestionsSubmit}
            maxQuestions={questions.length}
          />
        )}

        {step === 'results' && numQuestions && (
          <ScoreDisplay
            score={score}
            total={numQuestions}
            answers={answers}
            onReturnHome={onComplete}
          />
        )}

        {step === 'testing' && (
          <ChatInterface
            messages={messages}
            onSendMessage={handleAnswer}
            currentQuestion={selectedQuestions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={numQuestions || 0}
          />
        )}
      </div>
    </div>
  );
}