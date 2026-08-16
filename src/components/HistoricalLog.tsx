import { Trash2 } from 'lucide-react';
import { RunnerIcon } from '@/components/RunnerIcon';
import { Sailboat } from '@/components/Sailboat';
import type { Workout, WorkoutType } from '@/lib/supabase';
import { formatDate, formatKm } from '@/lib/week';

interface HistoricalLogProps {
  workouts: Workout[];
  onDelete: (ids: string[]) => void;
}

interface DayGroup {
  dateKey: string;
  dateLabel: string;
  totalKm: number;
  types: Set<WorkoutType>;
  ids: string[];
}

function dayKey(iso: string): string {
  return new Date(iso).toISOString().slice(0, 10);
}

function typeLabel(types: Set<WorkoutType>): string {
  const parts: string[] = [];
  if (types.has('run')) parts.push('RUN');
  if (types.has('row')) parts.push('ROW');
  if (types.has('hiit')) parts.push("HIIT");
  return parts.join(' + ');
}

export function HistoricalLog({ workouts, onDelete }: HistoricalLogProps) {
  const grouped = new Map<string, DayGroup>();

  for (const w of workouts) {
    const key = dayKey(w.created_at);
    const existing = grouped.get(key);
    if (existing) {
      existing.totalKm += Number(w.distance_km);
      existing.types.add(w.type);
      existing.ids.push(w.id);
    } else {
      grouped.set(key, {
        dateKey: key,
        dateLabel: formatDate(w.created_at),
        totalKm: Number(w.distance_km),
        types: new Set([w.type]),
        ids: [w.id],
      });
    }
  }

  const sorted = Array.from(grouped.values()).sort(
    (a, b) => new Date(b.dateKey).getTime() - new Date(a.dateKey).getTime()
  );

  return (
    <section className="glass-panel p-4 sm:p-5">
      <h2 className="text-arcade-orange text-glow-orange text-[12px] sm:text-[14px] mb-4 text-center">
        - FITNESS LOG -
      </h2>

      {sorted.length === 0 ? (
        <p className="text-arcade-orange text-[11px] text-center py-6 animate-blink">
          NO RECORDS YET
        </p>
      ) : (
        <ul className="space-y-2 max-h-[400px] overflow-y-auto">
          {sorted.map((g) => {
            const hasRun = g.types.has('run');
            const hasRow = g.types.has('row');
            const hasHIIT = g.types.has('hiit');
            return (
              <li
                key={g.dateKey}
                className="flex items-center gap-2 bg-arcade-black/50 border border-arcade-dim px-3 py-3"
              >
                <div className="flex items-center gap-1">
                  {hasRun && (
                    <RunnerIcon size={14} className="text-arcade-orange" />
                  )}
                  {hasRow && (
                    <Sailboat size={14} className="text-arcade-orange" />
                  )}
                  {hasHIIT && (
                    <span className="text-arcade-orange text-[11px] font-bold">H</span>
                  )}
                </div>
                <span className="text-[11px] text-arcade-orange w-20">
                  {g.dateLabel}
                </span>
                <span className="flex-1 text-[11px] text-arcade-orange uppercase">
                  {typeLabel(g.types)}
                </span>
                <span className="text-[12px] text-arcade-orange text-glow-orange">
                  {formatKm(g.totalKm)}
                </span>
                <button
                  onClick={() => onDelete(g.ids)}
                  aria-label="Delete day"
                  className="text-arcade-dim hover:text-arcade-red"
                >
                  <Trash2 size={12} strokeWidth={2.5} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
