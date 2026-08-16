import { WEEKLY_GOAL_KM, formatDate, formatWeekRange } from '@/lib/week';

const SEGMENTS = 20;

export interface GoalCycle {
  id: string;
  completed_at: string;
  period_start: string;
  period_end: string;
  total_km: number;
}

interface PowerMeterProps {
  totalKm: number;
  cycles: GoalCycle[];
}

export function PowerMeter({ totalKm, cycles }: PowerMeterProps) {
  const cycleKm = totalKm % WEEKLY_GOAL_KM;
  const complete = cycleKm >= WEEKLY_GOAL_KM || (totalKm > 0 && cycleKm === 0 && totalKm >= WEEKLY_GOAL_KM);
  const displayKm = complete ? WEEKLY_GOAL_KM : cycleKm;
  const pct = Math.min(displayKm / WEEKLY_GOAL_KM, 1);
  const filled = Math.round(pct * SEGMENTS);

  return (
    <section className="glass-panel-orange p-4 sm:p-5">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-arcade-orange text-glow-orange text-[12px] sm:text-[14px]">
          FILL RATE
        </h2>
        <div className="flex items-center gap-3">
          {cycles.length > 0 && (
            <span className="text-[10px] sm:text-[11px] text-arcade-orange">
              x{cycles.length}
            </span>
          )}
          <span className="text-arcade-orange text-glow-orange text-[12px] sm:text-[14px]">
            {displayKm.toFixed(1)}/{WEEKLY_GOAL_KM} KM
          </span>
        </div>
      </div>

      <p className="text-[9px] sm:text-[10px] text-arcade-orange mb-3">
        CURRENT BLOCK: {formatWeekRange()}
      </p>

      <div className="flex gap-[3px] bg-arcade-black p-2 border border-arcade-dim">
        {Array.from({ length: SEGMENTS }).map((_, i) => {
          const on = i < filled;
          return (
            <div
              key={i}
              className={`h-6 sm:h-8 flex-1 ${on ? 'bg-arcade-orange' : 'bg-arcade-dim'}`}
              style={{
                boxShadow: on ? '0 0 6px rgba(247,147,26,0.5)' : 'none',
              }}
            />
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p
          className={`text-[11px] sm:text-[12px] ${
            complete
              ? 'text-arcade-orange text-glow-orange animate-pulse-glow'
              : 'text-arcade-orange'
          }`}
        >
          {complete ? 'GOAL COMPLETED!' : `${(WEEKLY_GOAL_KM - displayKm).toFixed(1)} KM TO GO`}
        </p>
        {cycles.length > 0 && (
          <p className="text-[9px] text-arcade-orange">
            LAST: {formatDate(cycles[0].completed_at)}
          </p>
        )}
      </div>
    </section>
  );
}
