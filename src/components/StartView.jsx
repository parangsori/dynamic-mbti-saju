import { motion } from 'framer-motion';

export default function StartView({
  userName,
  onChangeUserName,
  birthDate,
  onChangeBirthDate,
  streak,
  evolutionStage,
  onStart,
  onOpenHistory
}) {
  return (
    <motion.div
      key="start"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-sm flex flex-col items-center px-6 py-10"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand to-cyan-400 rotate-6 flex items-center justify-center shadow-xl shadow-brand/20">
          <span className="text-2xl text-white font-black -rotate-6">MBTI</span>
        </div>
        {streak > 0 && (
          <div className="flex flex-col">
            <span className={`text-[10px] font-black uppercase tracking-tighter ${evolutionStage.color}`}>{evolutionStage.name}</span>
            <span className="text-xl font-black text-white">🔥 {streak}일째 기록 중</span>
          </div>
        )}
      </div>
      <h1 className="text-4xl font-extrabold mb-3 text-center text-white tracking-tight">다이내믹 MBTI</h1>
      <p className="text-slate-300 mb-10 text-center font-medium leading-relaxed">
        사주 기질과 오늘의 MBTI를 융합하여
        <br />
        나의 입체적인 모습을 분석해드립니다
      </p>

      <div className="w-full flex flex-col gap-3 mb-8">
        <div className="w-full bg-white/5 p-2 rounded-3xl backdrop-blur-xl border border-white/10 relative shadow-inner">
          <input
            value={userName}
            onChange={(event) => onChangeUserName(event.target.value)}
            placeholder="닉네임 (선택)"
            className="w-full bg-transparent text-white placeholder-slate-400 text-center text-xl py-4 outline-none font-bold"
            maxLength="10"
          />
          <div className="absolute inset-x-8 bottom-3 h-[2px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        </div>

        <div className="w-full bg-white/5 p-2 rounded-3xl backdrop-blur-xl border border-white/10 relative shadow-inner">
          <div className="absolute left-6 top-1/2 -translate-y-1/2 text-[10px] text-slate-500 font-bold uppercase tracking-widest">Birth</div>
          <input
            type="date"
            value={birthDate}
            onChange={(event) => onChangeBirthDate(event.target.value)}
            className="w-full bg-transparent text-white text-center text-xl py-4 outline-none font-bold"
          />
          <div className="absolute inset-x-8 bottom-3 h-[2px] bg-gradient-to-r from-transparent via-brand to-transparent opacity-50"></div>
        </div>
        <p className="text-[10px] text-center text-slate-500">생년월일을 입력하면 타고난 사주 기질과 비교해드려요</p>
      </div>

      <button
        onClick={onStart}
        className="w-full py-5 rounded-3xl font-black text-xl transition-all duration-300 bg-gradient-to-r from-brand to-cyan-500 text-white shadow-[0_0_40px_rgba(168,85,247,0.4)] hover:scale-[1.02] active:scale-[0.98]"
      >
        바로 시작하기
      </button>

      <p className="mt-4 text-[12px] text-slate-400 text-center break-keep">이름 없이도 1초 안에 시작할 수 있어요</p>

      <button onClick={onOpenHistory} className="mt-6 text-sm text-slate-400 underline underline-offset-4 hover:text-white transition-colors">
        🕒 나의 기록 & 활동 보기
      </button>
    </motion.div>
  );
}
