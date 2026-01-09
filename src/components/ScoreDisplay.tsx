import React from 'react';
import { Trophy, Home, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface ScoreDisplayProps {
  score: number;
  total: number;
  answers: Array<{ correct: boolean; time: number }>;
  onReturnHome: () => void;
}

export function ScoreDisplay({ score, total, answers, onReturnHome }: ScoreDisplayProps) {
  const percentage = (score / total) * 100;
  const avgTime =
    answers.reduce((sum, ans) => sum + ans.time, 0) / answers.length;

  const getGrade = () => {
    if (percentage >= 90) return { grade: 'A+', message: 'Outstanding! 🌟', color: 'from-yellow-400 to-orange-400' };
    if (percentage >= 80) return { grade: 'A', message: 'Excellent! 🎉', color: 'from-green-400 to-emerald-400' };
    if (percentage >= 70) return { grade: 'B', message: 'Great job! 💪', color: 'from-blue-400 to-cyan-400' };
    if (percentage >= 60) return { grade: 'C', message: 'Good effort! 👍', color: 'from-purple-400 to-pink-400' };
    return { grade: 'D', message: 'Keep practicing! 📚', color: 'from-orange-400 to-red-400' };
  };

  const gradeInfo = getGrade();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex-1 backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className={`w-32 h-32 rounded-full bg-gradient-to-br ${gradeInfo.color} flex items-center justify-center mb-6 shadow-2xl`}
      >
        <Trophy className="w-16 h-16 text-white" />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-4xl font-bold text-white mb-2"
      >
        Test Complete! 🎊
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-xl text-gray-300 mb-8"
      >
        {gradeInfo.message}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-2xl mb-8"
      >
        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
          <div className={`text-5xl font-bold bg-gradient-to-br ${gradeInfo.color} bg-clip-text text-transparent mb-2`}>
            {score}/{total}
          </div>
          <div className="text-gray-400 text-sm">Score</div>
        </div>

        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
          <div className={`text-5xl font-bold bg-gradient-to-br ${gradeInfo.color} bg-clip-text text-transparent mb-2`}>
            {percentage.toFixed(0)}%
          </div>
          <div className="text-gray-400 text-sm flex items-center justify-center gap-1">
            <TrendingUp className="w-4 h-4" />
            Accuracy
          </div>
        </div>

        <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
          <div className={`text-5xl font-bold bg-gradient-to-br ${gradeInfo.color} bg-clip-text text-transparent mb-2`}>
            {gradeInfo.grade}
          </div>
          <div className="text-gray-400 text-sm">Grade</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 w-full max-w-2xl mb-8"
      >
        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-cyan-400" />
          Performance Breakdown
        </h3>
        <div className="space-y-2">
          {answers.map((answer, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 rounded-lg bg-white/5"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    answer.correct ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {index + 1}
                </div>
                <span className={answer.correct ? 'text-green-400' : 'text-red-400'}>
                  {answer.correct ? '✓ Correct' : '✗ Wrong'}
                </span>
              </div>
              <span className="text-gray-400 text-sm">
                {answer.time.toFixed(2)}s
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-white/10 flex justify-between items-center">
          <span className="text-gray-300">Average Time</span>
          <span className="text-white font-semibold">{avgTime.toFixed(2)}s</span>
        </div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReturnHome}
        className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all flex items-center gap-2"
      >
        <Home className="w-5 h-5" />
        Return to Home
      </motion.button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-gray-400 text-sm mt-6"
      >
        Keep exploring the universe of knowledge! ✨
      </motion.p>
    </motion.div>
  );
}
