import type { ScoreCard as ScoreCardType } from "@/types/analysis";
import { ProgressRing } from "@/components/ui/progress-ring";
import { scoreTone } from "@/utils/score";

export function ScoreCard({ score }: { score: ScoreCardType }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.045] p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/42">{score.label}</p>
          <p className="mt-3 text-sm leading-6 text-ink/58">{score.detail}</p>
        </div>
        <ProgressRing value={score.value} size={86} stroke={7} />
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <span className={`font-mono text-xs uppercase tracking-[0.16em] ${scoreTone(score.value)}`}>{score.trend}</span>
        <span className="text-xs text-ink/42">last analysis</span>
      </div>
    </div>
  );
}
