/**
 * Saju-MBTI Fusion Logic
 * Based on the mapping between Sipsung (Ten Gods) and MBTI functions
 */

// Mapping Table: Sipsung to MBTI Function weights
export const SIP_MBTI_MAPPING = {
  // 비견/겁재 (Self/Social): I vs E
  '비견': { type: 'I', weight: 2 },
  '겁재': { type: 'E', weight: 2 },

  // 식신/상관 (Expression/Creativity): N vs S
  '식신': { type: 'N', weight: 1.5, detail: 'Natural Creativity' },
  '상관': { type: 'N', weight: 2, detail: 'Innovative Expression' },

  // 편재/정재 (Wealth/Reality): S vs N
  '편재': { type: 'S', weight: 2, detail: 'Dynamic Reality' },
  '정재': { type: 'S', weight: 1.5, detail: 'Stable Practicality' },

  // 편관/정관 (Duty/Order): J vs P
  '편관': { type: 'J', weight: 2, detail: 'Strong Discipline' },
  '정관': { type: 'J', weight: 1.5, detail: 'Rational Order' },

  // 편인/정인 (Intellect/Support): T vs F
  '편인': { type: 'T', weight: 2, detail: 'Deep Analysis' },
  '정인': { type: 'F', weight: 1.5, detail: 'Empathetic Support' },
};

/**
 * Calculates Saju Day Column (Ilju) from birthdate.
 * Note: This is a simplified version using a reference epoch.
 */
export function calculateIlju(birthDateStr) {
  const birthDate = new Date(birthDateStr);
  if (isNaN(birthDate)) return null;

  // Reference date: 1900-01-01 is 'Gap-Sool' (갑술) in some systems, 
  // but for simplicity, we'll use a known modern reference.
  // 2024-01-01 is 'Gap-Jin' (갑진)
  const refDate = new Date('2024-01-01');
  const diffDays = Math.floor((birthDate - refDate) / (1000 * 60 * 60 * 24));

  // Sexagenary cycle (60)
  const cycleIndex = (diffDays % 60 + 60) % 60;

  const stems = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  const branches = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];

  const stem = stems[cycleIndex % 10];
  const branch = branches[cycleIndex % 12];

  return {
    name: `${stem}${branch}`,
    stem,
    branch,
    element: getElement(stem),
  };
}

function getElement(stem) {
  if (['갑', '을'].includes(stem)) return 'Wood';
  if (['병', '정'].includes(stem)) return 'Fire';
  if (['무', '기'].includes(stem)) return 'Earth';
  if (['경', '신'].includes(stem)) return 'Metal';
  if (['임', '계'].includes(stem)) return 'Water';
  return 'Unknown';
}

/**
 * Derives MBTI base scores from Saju Ilju
 */
export function getSajuBaseScores(ilju) {
  // This would normally involve more complex Sipsung calculation based on Day Master
  // For now, we return a fixed 'kiji' (기질) based on the element.
  const base = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
  
  switch (ilju.element) {
    case 'Wood': base.N += 2; base.F += 1; break; // Growth, Creativity
    case 'Fire': base.E += 2; base.N += 1; break; // Passion, Expression
    case 'Earth': base.S += 2; base.J += 1; break; // Stability, Order
    case 'Metal': base.T += 2; base.J += 1; break; // Logic, Discipline
    case 'Water': base.I += 2; base.T += 1; break; // Wisdom, Deep thinking
  }
  
  return base;
}
