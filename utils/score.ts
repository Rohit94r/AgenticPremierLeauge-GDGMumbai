import type { ScoreCard } from "@/types/analysis";
import { clamp } from "@/lib/utils";

export function averageScore(scores: ScoreCard[]) {
  if (!scores.length) {
    return 0;
  }

  return Math.round(scores.reduce((total, score) => total + score.value, 0) / scores.length);
}

export function scoreTone(value: number) {
  if (value >= 90) {
    return "text-mint";
  }
  if (value >= 78) {
    return "text-cyan";
  }
  if (value >= 64) {
    return "text-limepulse";
  }
  return "text-pink";
}

export function normalizeScore(value: number) {
  return clamp(Math.round(value), 0, 100);
}
