// Run grading (S-C), challenge medals, and persistent best records for Turkey Run replayability.
const RECORDS_KEY = 'turkey_run_records_v2';
const LEGACY_BEST_KEY = 'turkey_run_best_score_v1';

export const MEDAL_DEFS = [
  { id: 'unplucked', label: 'Unplucked', desc: 'Escape with all 3 lives' },
  { id: 'ghost_bird', label: 'Ghost Bird', desc: 'Slip past 2+ searches' },
  { id: 'harvest_king', label: 'Harvest King', desc: 'Gather 45+ harvest items' },
  { id: 'narrow_escape', label: 'Narrow Escape', desc: 'Earn 6+ close calls' },
];

const GRADE_RANK = { S: 4, A: 3, B: 2, C: 1 };

export function loadRunRecords() {
  const fallback = { bestScore: 0, bestTime: null, bestGrade: null, unlockedMedals: [] };
  try {
    if (typeof localStorage === 'undefined') return fallback;
    const raw = localStorage.getItem(RECORDS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        bestScore: Number.isFinite(parsed.bestScore) ? Math.floor(parsed.bestScore) : 0,
        bestTime: Number.isFinite(parsed.bestTime) ? parsed.bestTime : null,
        bestGrade: typeof parsed.bestGrade === 'string' ? parsed.bestGrade : null,
        unlockedMedals: Array.isArray(parsed.unlockedMedals) ? parsed.unlockedMedals : [],
      };
    }
    const legacy = Number(localStorage.getItem(LEGACY_BEST_KEY));
    if (Number.isFinite(legacy) && legacy > 0) {
      fallback.bestScore = Math.floor(legacy);
    }
  } catch {
    // Ignore storage access errors in restricted sandboxed contexts.
  }
  return fallback;
}

export function evaluateRunGrade(state) {
  if (state.outcome !== 'escaped') {
    return { grade: 'C', title: 'Plucked Early', score: state.score };
  }
  const rating =
    state.score +
    state.lives * 550 +
    state.stealthSlips * 350 +
    state.decoyBaits * 300 +
    state.closeCalls * 180 +
    (state.mode === 'roast' ? 750 : 0);

  if (rating >= 7400 && state.lives >= 2) {
    return { grade: 'S', title: 'Grand Escapee', score: rating };
  }
  if (rating >= 5800) {
    return { grade: 'A', title: 'Fleet Feather', score: rating };
  }
  if (rating >= 4400) {
    return { grade: 'B', title: 'Clever Bird', score: rating };
  }
  return { grade: 'C', title: 'Lucky Trot', score: rating };
}

export function computeRunMedals(state) {
  const escaped = state.outcome === 'escaped';
  const totalHarvest = state.cornCount + state.pumpkinCount;
  return [
    { ...MEDAL_DEFS[0], earned: escaped && state.lives >= 3 },
    { ...MEDAL_DEFS[1], earned: state.stealthSlips >= 2 },
    { ...MEDAL_DEFS[2], earned: totalHarvest >= 45 },
    { ...MEDAL_DEFS[3], earned: state.closeCalls >= 6 },
  ];
}

export function saveRunRecords(state, gradeInfo, medals) {
  const records = loadRunRecords();
  const newlyUnlocked = [];
  const nextSet = new Set(records.unlockedMedals);

  for (let i = 0; i < medals.length; i += 1) {
    if (medals[i].earned && !nextSet.has(medals[i].id)) {
      nextSet.add(medals[i].id);
      newlyUnlocked.push(medals[i].id);
    }
  }

  const nextBestScore = Math.max(records.bestScore, Math.floor(state.score));
  let nextBestTime = records.bestTime;
  if (state.outcome === 'escaped' && (nextBestTime === null || state.runTime < nextBestTime)) {
    nextBestTime = Math.round(state.runTime * 10) / 10;
  }

  let nextBestGrade = records.bestGrade;
  if (!nextBestGrade || (GRADE_RANK[gradeInfo.grade] || 0) > (GRADE_RANK[nextBestGrade] || 0)) {
    nextBestGrade = gradeInfo.grade;
  }

  const updated = {
    bestScore: nextBestScore,
    bestTime: nextBestTime,
    bestGrade: nextBestGrade,
    unlockedMedals: [...nextSet],
  };

  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(updated));
    }
  } catch {
    // Ignore storage quota or sandbox restrictions.
  }

  return { records: updated, newlyUnlocked };
}
