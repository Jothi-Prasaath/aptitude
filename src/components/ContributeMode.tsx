import React, { useState } from 'react';
import { ArrowLeft, Plus, Trash2, Send, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import type { Question } from '../App';

interface ContributeModeProps {
  onComplete: (questions: Question[]) => void;
  onBack: () => void;
}

interface QuestionForm {
  question: string;
  correctAnswer: string;
  options: string[];
}

export function ContributeMode({ onComplete, onBack }: ContributeModeProps) {
  const [numQuestions, setNumQuestions] = useState<number | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<QuestionForm[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<QuestionForm>({
    question: '',
    correctAnswer: '',
    options: ['', '', '', ''],
  });
  const [step, setStep] = useState<'input-count' | 'add-questions'>('input-count');

  const handleNumQuestionsSubmit = () => {
    if (numQuestions && numQuestions > 0) {
      setStep('add-questions');
    }
  };

  const handleAddQuestion = () => {
    if (
      currentQuestion.question.trim() &&
      currentQuestion.options.every((opt) => opt.trim()) &&
      currentQuestion.correctAnswer.trim()
    ) {
      const updatedQuestions = [...questions, currentQuestion];
      setQuestions(updatedQuestions);

      if (updatedQuestions.length === numQuestions) {
        // All questions added, complete
        const formattedQuestions: Question[] = updatedQuestions.map((q) => ({
          question: q.question,
          correctAnswer: q.correctAnswer,
          options: q.options,
        }));
        onComplete(formattedQuestions);
      } else {
        // Move to next question
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setCurrentQuestion({
          question: '',
          correctAnswer: '',
          options: ['', '', '', ''],
        });
      }
    }
  };

  const updateOption = (index: number, value: string) => {
    const newOptions = [...currentQuestion.options];
    newOptions[index] = value;
    setCurrentQuestion({ ...currentQuestion, options: newOptions });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-3xl w-full">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white">Contribute Questions 💪</h2>
          </div>

          {step === 'input-count' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div>
                <label className="block text-gray-300 mb-3 text-lg">
                  How many questions do you want to add?
                </label>
                <input
                  type="number"
                  min="1"
                  value={numQuestions || ''}
                  onChange={(e) => setNumQuestions(parseInt(e.target.value) || null)}
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all text-lg"
                  placeholder="Enter number of questions..."
                  autoFocus
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNumQuestionsSubmit}
                disabled={!numQuestions || numQuestions <= 0}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Continue
              </motion.button>
            </motion.div>
          )}

          {step === 'add-questions' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-300">
                  Question {currentQuestionIndex + 1} of {numQuestions}
                </p>
                <div className="flex gap-1">
                  {Array.from({ length: numQuestions || 0 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-2 h-2 rounded-full ${
                        i < questions.length
                          ? 'bg-cyan-500'
                          : i === currentQuestionIndex
                          ? 'bg-blue-500'
                          : 'bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Question</label>
                <textarea
                  value={currentQuestion.question}
                  onChange={(e) =>
                    setCurrentQuestion({ ...currentQuestion, question: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all resize-none"
                  rows={3}
                  placeholder="Enter your question..."
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Options (MCQ)</label>
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold text-sm">
                        {String.fromCharCode(65 + index)}
                      </div>
                      <input
                        value={option}
                        onChange={(e) => updateOption(index, e.target.value)}
                        className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 transition-all"
                        placeholder={`Option ${String.fromCharCode(65 + index)}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Correct Answer</label>
                <input
                  value={currentQuestion.correctAnswer}
                  onChange={(e) =>
                    setCurrentQuestion({ ...currentQuestion, correctAnswer: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/50 transition-all"
                  placeholder="Enter the correct answer exactly as it appears in options..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddQuestion}
                disabled={
                  !currentQuestion.question.trim() ||
                  !currentQuestion.options.every((opt) => opt.trim()) ||
                  !currentQuestion.correctAnswer.trim()
                }
                className="w-full py-4 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold hover:shadow-lg hover:shadow-green-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                {currentQuestionIndex + 1 === numQuestions ? 'Finish & Save' : 'Add Question'}
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
