import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AppLock({ correctPin, onUnlock }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleNumberClick = (num) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 4) {
        if (newPin === correctPin) {
          onUnlock();
        } else {
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 600);
        }
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center px-8"
    >
      <div className="mb-12 text-center">
        <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
          <span className="text-2xl">🔒</span>
        </div>
        <h2 className="text-xl font-bold text-white mb-2">보안 잠금</h2>
        <p className="text-sm text-slate-400">개인정보 보호를 위해 PIN 번호를 입력해주세요</p>
      </div>

      <div className={`flex gap-4 mb-16 ${error ? 'animate-shake' : ''}`}>
        {[0, 1, 2, 3].map((i) => (
          <div 
            key={i}
            className={`w-4 h-4 rounded-full border-2 border-brand transition-all duration-300 ${pin.length > i ? 'bg-brand scale-110' : 'bg-transparent'}`}
          />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6 w-full max-w-[280px]">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '←'].map((val, i) => (
          <button
            key={i}
            onClick={() => {
              if (val === '←') setPin(pin.slice(0, -1));
              else if (val !== '') handleNumberClick(val);
            }}
            className="w-full aspect-square rounded-full flex items-center justify-center text-2xl font-bold text-white bg-white/5 hover:bg-white/10 active:scale-90 transition-all border border-white/5"
          >
            {val}
          </button>
        ))}
      </div>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}</style>
    </motion.div>
  );
}
