import { RunnerIcon } from '@/components/RunnerIcon';
import type { Workout } from '@/lib/supabase';
import { formatDate, formatKm } from '@/lib/week';

interface HighScoreListProps {
  workouts: Workout[];
}

function rankLabel(i: number): string {
  if (i === 0) return 'GOLD';
  if (i === 1) return 'SILVER';
  if (i === 2) return 'BRONZE';
  return `${i + 1}TH`;
}

function rankClass(i: number): string {
  if (i <= 2) return 'text-arcade-orange text-glow-orange';
  return 'text-arcade-orange';
}

export function HighScoreList({ workouts }: HighScoreListProps) {
  const runs = workouts
    .filter((w) => w.type === 'run')
    .sort((a, b) => Number(b.distance_km) - Number(a.distance_km));

  return (
    <section className="glass-panel p-4 sm:p-5">
      <h2 className="text-arcade-orange text-glow-orange text-[12px] sm:text-[14px] mb-4 text-center">
        - DISTANCE RECORDS -
      </h2>

      {runs.length === 0 ? (
        <p className="text-arcade-orange text-[11px] text-center py-6 animate-blink">
          NO RUNS YET
        </p>
      ) : (
        <ul className="space-y-2">
          {runs.map((w, i) => (
            <li
              key={w.id}
              className="flex items-center gap-3 bg-arcade-black/50 border border-arcade-dim px-3 py-3"
            >
              <span className={`text-[11px] w-16 ${rankClass(i)}`}>
                {rankLabel(i)}
              </span>
              <RunnerIcon size={16} className="text-arcade-orange" />
              <span className="flex-1 text-[11px] text-arcade-orange">
                {formatDate(w.created_at)}
              </span>
              <span className="text-[12px] text-arcade-orange text-glow-orange">
                {formatKm(Number(w.distance_km))}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
