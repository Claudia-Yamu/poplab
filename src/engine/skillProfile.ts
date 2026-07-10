import {
  historyStorage,
} from "@/lib/storage/history";

import type {
  HistoryRecord,
} from "@/types/history";

export type SkillProfile = {
  avgDifficulty: number;
  totalSessions: number;
  highIntensityRatio: number;
};

export function calculateSkillProfile(): SkillProfile {
  const history: HistoryRecord[] =
  historyStorage.load();

  if (history.length === 0) {
    return {
      avgDifficulty: 1,
      totalSessions: 0,
      highIntensityRatio: 0,
    };
  }

  const totalSessions = history.length;

  const difficulties = history.map(
  (t) =>
    t.movement?.difficulty ?? 1
);

  const avgDifficulty =
    difficulties.reduce((a, b) => a + b, 0) / difficulties.length;

  const highIntensityRatio =
    history.filter((t) => (t.movement?.difficulty ?? 1) >= 4).length /
    totalSessions;

  return {
    avgDifficulty,
    totalSessions,
    highIntensityRatio,
  };
}