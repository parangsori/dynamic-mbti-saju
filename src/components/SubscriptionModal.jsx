import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SubscriptionModal({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-slate-900 border border-brand/30 rounded-[2.5rem] w-full max-w-sm shadow-[0_0_100px_rgba(168,85,247,0.3)] overflow-hidden relative flex flex-col p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-0 right-0 p-6">
          <button onClick={onClose} className="text-slate-500 text-2xl">×</button>
        </div>

        <div className="text-center mb-8">
          <div className="inline-block px-4 py-1.5 rounded-full bg-brand/20 border border-brand/30 text-brand text-[10px] font-black tracking-widest uppercase mb-4">
            Dynamic Premium
          </div>
          <h2 className="text-3xl font-black text-white mb-2 italic">Unlimited Insights</h2>
          <p className="text-slate-400 text-sm">한계를 넘어선 나만의 데이터 분석</p>
        </div>

        <div className="space-y-4 mb-10">
          {[
            { icon: '🎨', title: '무제한 프리미엄 테마', desc: '나만의 스타일로 커스텀' },
            { icon: '📊', title: '심층 통계 리포트', desc: '1년치 데이터 정밀 분석' },
            { icon: '🔮', title: '궁합/운세 무제한', desc: '연인, 친구와 무제한 매칭' },
            { icon: '🚫', title: '광고 없는 쾌적함', desc: '순수하게 데이터에 집중' }
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-xl border border-white/5">
                {item.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-white">{item.title}</p>
                <p className="text-[11px] text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full py-5 rounded-2xl bg-gradient-to-r from-brand to-cyan-500 text-white font-black text-xl shadow-lg shadow-brand/30 hover:scale-[1.02] active:scale-95 transition-all">
          월 4,900원으로 시작하기
        </button>
        
        <p className="mt-4 text-[10px] text-slate-500 text-center">
          구독은 언제든 해지 가능합니다. 7일 무료 체험 포함.
        </p>
      </motion.div>
    </motion.div>
  );
}
