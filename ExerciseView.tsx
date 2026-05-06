/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lesson } from './types';
import { X, Trophy, AlertCircle, CheckCircle2, UserCircle2, Star } from 'lucide-react';

interface ExerciseViewProps {
  lesson: Lesson;
  onBack: () => void;
}

export default function ExerciseView({ lesson, onBack }: ExerciseViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gorScore, setGorScore] = useState(0);
  const [gayaneScore, setGayaneScore] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState<'gor' | 'gayane'>('gor');
  const [isGameOver, setIsGameOver] = useState(false);

  const currentExercise = lesson.exercises[currentIndex];
  const isLast = currentIndex === lesson.exercises.length - 1;

  const handleNext = () => {
    if (isLast) {
      setIsGameOver(true);
    } else {
      setCurrentIndex(v => v + 1);
      setCurrentPlayer(v => v === 'gor' ? 'gayane' : 'gor');
      setSelectedOption(null);
      setIsCorrect(null);
      setShowResult(false);
    }
  };

  const checkAnswer = (option: string) => {
    if (showResult) return;
    setSelectedOption(option);
    const isRight = option === currentExercise.answer;
    setIsCorrect(isRight);
    setShowResult(true);
    
    if (isRight) {
      if (currentPlayer === 'gor') setGorScore(s => s + 1);
      else setGayaneScore(s => s + 1);
    }

    setTimeout(() => {
      handleNext();
    }, 1500);
  };

  if (isGameOver) {
    const winner = gorScore > gayaneScore ? 'ԳՈՌԸ' : gayaneScore > gorScore ? 'ԳԱՅԱՆԵՆ' : 'ՈՉ-ՈՔ';
    const winnerColor = gorScore > gayaneScore ? 'text-gor-cyan' : gayaneScore > gorScore ? 'text-gayane-pink' : 'text-brand-indigo';

    return (
      <div className="text-center space-y-12 py-12 px-4 max-w-2xl mx-auto">
        <motion.div 
          initial={{ scale: 0, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          className="w-48 h-48 bg-white rounded-[40px] flex items-center justify-center mx-auto shadow-2xl border-8 border-slate-50"
        >
          <Trophy className={`w-24 h-24 ${winnerColor}`} />
        </motion.div>
        
        <div className="space-y-4">
          <h2 className={`text-6xl md:text-7xl font-black uppercase leading-none tracking-tighter ${winnerColor}`}>
             {winner === 'ՈՉ-ՈՔ' ? winner : `${winner} \n ՀԱՂԹԵՑ!`}
          </h2>
          <div className="flex justify-center gap-3">
             {[1, 2, 3].map(i => (
               <Star key={i} className="w-10 h-10 text-yellow-400 fill-current animate-bounce" style={{ animationDelay: `${i * 0.1}s` }} />
             ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 w-full">
          <div className="lesson-card p-8 bg-slate-50/50">
            <span className="gor-badge mb-4 inline-block">ԳՈՌ</span>
            <div className="text-6xl font-black text-slate-800">{gorScore}</div>
          </div>
          <div className="lesson-card p-8 bg-slate-50/50">
            <span className="gayane-badge mb-4 inline-block">ԳԱՅԱՆԵ</span>
            <div className="text-6xl font-black text-slate-800">{gayaneScore}</div>
          </div>
        </div>

        <button onClick={onBack} className="btn-primary w-full py-6 text-2xl">
          ՀԵՏ ԴԵՊԻ ԳԼԽԱՎՈՐ
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-4 px-4 space-y-8">
      {/* HUD */}
      <div className="flex items-center justify-between gap-4">
        <button onClick={onBack} className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors shadow-sm">
          <X className="w-8 h-8 text-slate-400" />
        </button>
        
        <div className="flex gap-4 items-center">
           <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl transition-all shadow-sm border-2 ${currentPlayer === 'gor' ? 'bg-white border-gor-cyan scale-110 shadow-gor-cyan/10' : 'bg-slate-50 border-transparent opacity-50'}`}>
              <div className="w-8 h-8 bg-gor-cyan/20 rounded-lg flex items-center justify-center">
                 <UserCircle2 className="w-5 h-5 text-gor-cyan" />
              </div>
              <span className="font-black text-2xl text-slate-800">{gorScore}</span>
           </div>
           
           <div className="text-slate-200 font-bold text-2xl tracking-tighter">VS</div>

           <div className={`flex items-center gap-3 px-6 py-3 rounded-2xl transition-all shadow-sm border-2 ${currentPlayer === 'gayane' ? 'bg-white border-gayane-pink scale-110 shadow-gayane-pink/10' : 'bg-slate-50 border-transparent opacity-50'}`}>
              <span className="font-black text-2xl text-slate-800">{gayaneScore}</span>
              <div className="w-8 h-8 bg-gayane-pink/20 rounded-lg flex items-center justify-center">
                 <UserCircle2 className="w-5 h-5 text-gayane-pink" />
              </div>
           </div>
        </div>

        <div className="bg-white border border-slate-200 px-6 py-3 rounded-2xl shadow-sm hidden md:block">
           <span className="text-slate-400 font-black text-xl uppercase tracking-tighter">{currentIndex + 1} / {lesson.exercises.length}</span>
        </div>
      </div>

      <div className="relative">
         <div className={`absolute -top-6 left-1/2 -translate-x-1/2 px-10 py-3 rounded-2xl font-black text-white uppercase tracking-widest z-20 text-sm shadow-xl transition-all duration-500 ${currentPlayer === 'gor' ? 'bg-gor-cyan rotate-[-2deg]' : 'bg-gayane-pink rotate-[2deg]'}`}>
            {currentPlayer === 'gor' ? 'ԳՈՌԻ ՀԵՐԹՆ Է' : 'ԳԱՅԱՆԵԻ ՀԵՐԹՆ Է'}
         </div>
         
         <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="lesson-card p-10 md:p-16 relative overflow-hidden"
            >
              <div className="relative z-10 space-y-12">
                 <div className="text-center space-y-4">
                    <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${currentPlayer === 'gor' ? 'bg-gor-cyan/10 border-gor-cyan text-gor-cyan' : 'bg-gayane-pink/10 border-gayane-pink text-gayane-pink'}`}>
                       ԳՏԻՐ ԹԱՐԳՄԱՆՈՒԹՅՈՒՆԸ
                    </span>
                    <h3 className="text-5xl md:text-7xl font-black text-slate-800 italic uppercase tracking-tighter leading-tight">
                       {currentExercise.question}
                    </h3>
                 </div>

                 <div className="grid grid-cols-1 gap-4 max-w-md mx-auto">
                    {currentExercise.options.map((opt) => (
                      <button
                        key={opt}
                        disabled={showResult}
                        onClick={() => checkAnswer(opt)}
                        className={`p-6 rounded-2xl border-4 text-2xl font-black transition-all flex items-center justify-between group transform active:scale-[0.98] ${
                          selectedOption === opt
                            ? isCorrect 
                              ? 'bg-green-500 border-green-600 text-white shadow-xl shadow-green-200'
                              : 'bg-red-500 border-red-600 text-white shadow-xl shadow-red-200'
                            : 'bg-white border-slate-100 hover:border-brand-indigo text-slate-700 shadow-sm'
                        }`}
                      >
                        <span>{opt}</span>
                        {selectedOption === opt && (
                          isCorrect ? <CheckCircle2 className="w-10 h-10" /> : <AlertCircle className="w-10 h-10" />
                        )}
                      </button>
                    ))}
                 </div>
              </div>
            </motion.div>
         </AnimatePresence>
      </div>

      <div className="h-6 bg-white rounded-full overflow-hidden shadow-inner p-1 border border-slate-100">
        <motion.div 
          className={`h-full rounded-full ${currentPlayer === 'gor' ? 'bg-gor-cyan shadow-[0_0_15px_rgba(6,182,212,0.5)]' : 'bg-gayane-pink shadow-[0_0_15px_rgba(236,72,153,0.5)]'}`}
          animate={{ width: `${((currentIndex + 1) / lesson.exercises.length) * 100}%` }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        />
      </div>

      <AnimatePresence>
         {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-center font-black italic text-4xl uppercase tracking-widest ${isCorrect ? 'text-green-500 animate-pulse' : 'text-red-500'}`}
            >
              {isCorrect ? 'ՃԻՇՏ Է! ✨' : 'ՍԽԱԼ Է! 🦾'}
            </motion.div>
         )}
      </AnimatePresence>
    </div>
  );
}
