import React from 'react';
import { Brain, Users, Rocket } from 'lucide-react';
import { motion } from 'motion/react';
import type { AppMode } from '../App';

interface HomePageProps {
  onModeChange: (mode: AppMode) => void;
  hasQuestions: boolean;
}

export function HomePage({ onModeChange, hasQuestions }: HomePageProps) {
  const menuItems = [
    {
      id: 'test' as AppMode,
      icon: Brain,
      title: 'Test',
      emoji: '🧠',
      description: 'Challenge yourself with aptitude questions',
      gradient: 'from-purple-500 to-pink-500',
      disabled: !hasQuestions,
    },
    {
      id: 'contribute' as AppMode,
      icon: Users,
      title: 'Contribute',
      emoji: '💪',
      description: 'Add new questions to the database',
      gradient: 'from-blue-500 to-cyan-500',
      disabled: false,
    },
    {
      id: 'exit' as AppMode,
      icon: Rocket,
      title: 'Exit',
      emoji: '😴',
      description: 'Take a break and come back later',
      gradient: 'from-orange-500 to-red-500',
      disabled: false,
    },
  ];

  const handleClick = (id: AppMode) => {
    if (id === 'exit') {
      // Show goodbye message
      alert('Have a Good Day!!!!!!!!!!!!! 😎');
      return;
    }
    onModeChange(id);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
            Apti Sessions
          </h1>
          <div className="h-1 w-32 mx-auto bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mb-6"></div>
          <p className="text-xl text-gray-300">
            Welcome to your cosmic learning journey 🚀
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                whileHover={item.disabled ? {} : { scale: 1.05, y: -10 }}
                whileTap={item.disabled ? {} : { scale: 0.95 }}
                onClick={() => !item.disabled && handleClick(item.id)}
                disabled={item.disabled}
                className={`
                  relative group p-8 rounded-2xl backdrop-blur-md bg-white/5 border border-white/10
                  shadow-2xl transition-all duration-300 overflow-hidden
                  ${item.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-white/30 cursor-pointer'}
                `}
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative z-10">
                  <div className="mb-6 flex justify-center">
                    <div
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${item.gradient} flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold text-white mb-2">
                    {item.title} {item.emoji}
                  </h2>

                  <p className="text-gray-300 text-sm">
                    {item.disabled && item.id === 'test'
                      ? 'Add questions first to start testing'
                      : item.description}
                  </p>
                </div>

                {/* Glow effect */}
                {!item.disabled && (
                  <div
                    className={`absolute -inset-1 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10`}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-center mt-12 text-gray-400 text-sm"
        >
          <p>Explore the universe of knowledge, one question at a time ✨</p>
        </motion.div>
      </div>
    </div>
  );
}
