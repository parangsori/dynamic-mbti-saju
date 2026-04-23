import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';

export default function SwipeTest({
  currIdx,
  totalQuestions,
  question,
  onAnswer,
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 150], [-15, 15]);
  const opacity = useTransform(x, [-150, -50, 0, 50, 150], [0.5, 1, 1, 1, 0.5]);
  const leftOpacity = useTransform(x, [-150, -50], [1, 0]);
  const rightOpacity = useTransform(x, [50, 150], [0, 1]);

  const handleDragEnd = (event, info) => {
    if (info.offset.x > 100) {
      onAnswer(question.options[1]); // Swipe Right -> Option B
    } else if (info.offset.x < -100) {
      onAnswer(question.options[0]); // Swipe Left -> Option A
    }
  };

  return (
    <div className="w-full min-h-[100dvh] flex flex-col items-center justify-start pt-12 pb-10 px-6 bg-slate-950 overflow-hidden">
      {/* Progress Bar */}
      <div className="w-full max-w-sm mb-12">
        <div className="flex justify-between items-end mb-2 text-slate-400 font-bold">
          <span className="text-xl italic text-brand">Dynamic Test</span>
          <span className="text-sm">{currIdx + 1} / {totalQuestions}</span>
        </div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-brand"
            initial={{ width: 0 }}
            animate={{ width: `${((currIdx + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-sm relative">
        <h2 className="text-2xl font-bold text-white text-center mb-8 break-keep">
          {question.q}
        </h2>

        <div className="relative w-full aspect-[3/4] flex items-center justify-center">
          <AnimatePresence>
            <motion.div
              key={currIdx}
              style={{ x, rotate, opacity }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={handleDragEnd}
              whileTap={{ scale: 0.95 }}
              className="absolute w-full h-full bg-slate-900 rounded-[40px] border border-white/10 shadow-2xl cursor-grab active:cursor-grabbing flex flex-col overflow-hidden"
            >
              <div className="flex-1 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative">
                {/* Background Indicators */}
                <motion.div 
                  style={{ opacity: leftOpacity }}
                  className="absolute inset-0 bg-red-500/20 flex items-center justify-center"
                >
                  <span className="text-4xl font-black text-red-500 rotate-[-12deg] border-4 border-red-500 px-4 py-2 rounded-xl">LEFT</span>
                </motion.div>
                <motion.div 
                  style={{ opacity: rightOpacity }}
                  className="absolute inset-0 bg-green-500/20 flex items-center justify-center"
                >
                  <span className="text-4xl font-black text-green-500 rotate-[12deg] border-4 border-green-500 px-4 py-2 rounded-xl">RIGHT</span>
                </motion.div>

                {/* Question Image */}
                <img 
                  src={question.image || `/src/assets/situations/${currIdx + 1}_left.png`} 
                  alt="Scenario" 
                  className="w-full h-full object-cover opacity-60"
                />
              </div>

              <div className="p-8 bg-slate-900/90 backdrop-blur-md">
                <div className="flex justify-between gap-4">
                  <div className="flex-1 text-center">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Swipe Left</span>
                    <p className="text-white font-bold leading-tight">{question.options[0].text}</p>
                  </div>
                  <div className="w-px bg-white/10" />
                  <div className="flex-1 text-center">
                    <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Swipe Right</span>
                    <p className="text-white font-bold leading-tight">{question.options[1].text}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="mt-12 text-slate-500 text-sm animate-bounce">
          ← Swipe to choose →
        </p>
      </div>
    </div>
  );
}
