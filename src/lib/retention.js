/**
 * Retention & Gamification Logic
 */

export function calculateStreak(historyData) {
  if (!historyData || historyData.length === 0) return 0;

  let streak = 0;
  const today = new Date().toDateString();
  const sortedHistory = [...historyData].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  let lastDate = new Date(sortedHistory[0].createdAt);
  if (lastDate.toDateString() === today || isYesterday(lastDate)) {
    streak = 1;
    for (let i = 1; i < sortedHistory.length; i++) {
      const currentDate = new Date(sortedHistory[i].createdAt);
      if (isYesterday(lastDate, currentDate)) {
        streak++;
        lastDate = currentDate;
      } else if (lastDate.toDateString() === currentDate.toDateString()) {
        continue; // Same day, ignore
      } else {
        break;
      }
    }
  }

  return streak;
}

function isYesterday(date1, date2 = new Date()) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  d2.setDate(d2.getDate() - 1);
  return d1.toDateString() === d2.toDateString();
}

export function getAchievementBadges(streak, totalTests) {
  const badges = [];
  
  if (streak >= 3) badges.push({ id: 'streak_3', name: '3일 연속 기록', icon: '🔥' });
  if (streak >= 7) badges.push({ id: 'streak_7', name: '일주일의 기록가', icon: '💎' });
  
  if (totalTests >= 1) badges.push({ id: 'first_test', name: '첫 발걸음', icon: '🌱' });
  if (totalTests >= 10) badges.push({ id: 'mbti_master', name: '성향 탐험가', icon: '🧭' });
  
  return badges;
}

export function getEvolutionStage(streak) {
  if (streak >= 14) return { name: '완성된 자아', level: 4, color: 'text-purple-400' };
  if (streak >= 7) return { name: '성장하는 자아', level: 3, color: 'text-cyan-400' };
  if (streak >= 3) return { name: '깨어나는 자아', level: 2, color: 'text-emerald-400' };
  return { name: '시작하는 자아', level: 1, color: 'text-slate-400' };
}
