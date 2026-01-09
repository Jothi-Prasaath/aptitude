import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { ContributeMode } from './components/ContributeMode';
import { TestMode } from './components/TestMode';
import { SpaceBackground } from './components/SpaceBackground';

export interface Question {
  question: string;
  correctAnswer: string;
  options: string[];
}

export type AppMode = 'home' | 'test' | 'contribute';

export default function App() {
  const [mode, setMode] = useState<AppMode>('home');
  const [questions, setQuestions] = useState<Question[]>([
    {
      question: "What is 15% of 200?",
      correctAnswer: "30",
      options: ["25", "30", "35", "40"]
    },
    {
      question: "If a train travels 120 km in 2 hours, what is its average speed?",
      correctAnswer: "60 km/h",
      options: ["50 km/h", "60 km/h", "70 km/h", "80 km/h"]
    },
    {
      question: "What is the next number in the sequence: 2, 4, 8, 16, ?",
      correctAnswer: "32",
      options: ["24", "28", "32", "36"]
    },
    {
      question: "A shopkeeper gives 20% discount on an item marked at $500. What is the selling price?",
      correctAnswer: "$400",
      options: ["$350", "$400", "$450", "$480"]
    },
    {
      question: "If 5x + 3 = 23, what is the value of x?",
      correctAnswer: "4",
      options: ["3", "4", "5", "6"]
    },
    {
      question: "What is the area of a rectangle with length 12 cm and width 8 cm?",
      correctAnswer: "96 sq cm",
      options: ["84 sq cm", "96 sq cm", "100 sq cm", "108 sq cm"]
    },
    {
      question: "A car covers 240 km in 4 hours. How much distance will it cover in 7 hours at the same speed?",
      correctAnswer: "420 km",
      options: ["380 km", "400 km", "420 km", "440 km"]
    },
    {
      question: "What is 3/4 expressed as a percentage?",
      correctAnswer: "75%",
      options: ["60%", "70%", "75%", "80%"]
    },
    {
      question: "If the cost price of an item is $80 and it is sold at $100, what is the profit percentage?",
      correctAnswer: "25%",
      options: ["20%", "25%", "30%", "35%"]
    },
    {
      question: "What is the simple interest on $1000 for 2 years at 5% per annum?",
      correctAnswer: "$100",
      options: ["$50", "$75", "$100", "$125"]
    }
  ]);

  const addQuestions = (newQuestions: Question[]) => {
    setQuestions([...questions, ...newQuestions]);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0a0e27]">
      <SpaceBackground />
      
      <div className="relative z-10">
        {mode === 'home' && (
          <HomePage 
            onModeChange={setMode} 
            hasQuestions={questions.length > 0}
          />
        )}
        
        {mode === 'contribute' && (
          <ContributeMode 
            onComplete={(newQuestions) => {
              addQuestions(newQuestions);
              setMode('home');
            }}
            onBack={() => setMode('home')}
          />
        )}
        
        {mode === 'test' && (
          <TestMode 
            questions={questions}
            onComplete={() => setMode('home')}
            onBack={() => setMode('home')}
          />
        )}
      </div>
    </div>
  );
}