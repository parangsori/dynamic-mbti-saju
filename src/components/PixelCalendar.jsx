import React from 'react';
import { motion } from 'framer-motion';

export default function PixelCalendar({ historyData }) {
  // Mocking 365 days for the "Year in Pixels" view
  const days = Array.from({ length: 365 }, (_, i) => {
    // Check if we have history for this index (just for demo)
    const entry = historyData[i % historyData.length];
    return {
      id: i,
      mbti: entry?.mbti || null,
      moodColor: entry ? getColorForMBTI(entry.mbti) : 'bg-slate-800/30',
      date: new Date(2026, 0, i + 1).toLocaleDateString(),
    };
  });

  return (
    <div className="w-full bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-3xl p-6 mt-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          Year in Pixels
        </h3>
        <span className="text-[10px] text-slate-500 font-mono">2026 EMOTIONAL LOG</span>
      </div>

      <div className="grid grid-cols-12 gap-1.5 aspect-square sm:aspect-video overflow-hidden">
        {days.map((day) => (
          <motion.div
            key={day.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: day.id * 0.001 }}
            className={`aspect-square rounded-[2px] sm:rounded-[4px] ${day.moodColor} transition-all hover:scale-150 hover:z-10 cursor-help relative group`}
          >
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-20">
              {day.date}: {day.mbti || 'No Record'}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-4 justify-center">
        {['INTJ', 'ENFP', 'ISTJ', 'ESFJ'].map((type) => (
          <div key={type} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-sm ${getColorForMBTI(type)}`} />
            <span className="text-[10px] text-slate-400 font-medium">{type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function getColorForMBTI(mbti) {
  if (!mbti) return 'bg-slate-800/30';
  const type = mbti.toUpperCase();
  if (type.includes('NF')) return 'bg-green-500'; // Diplomat
  if (type.includes('NT')) return 'bg-purple-500'; // Analyst
  if (type.includes('SJ')) return 'bg-blue-500'; // Sentinel
  if (type.includes('SP')) return 'bg-yellow-500'; // Explorer
  return 'bg-brand';
}
