import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Unit, Workout, WorkoutType } from '@/lib/supabase';
import { RunnerIcon } from '@/components/RunnerIcon';
import { Sailboat } from '@/components/Sailboat';
import { MILE_TO_KM, HIIT_KM_VALUE, BASE_CLASSES_COUNT, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear } from '@/lib/week';
import { PowerMeter, type GoalCycle } from '@/components/PowerMeter';
import { TotalsBar } from '@/components/TotalsBar';
import { HighScoreList } from '@/components/HighScoreList';
import { HistoricalLog } from '@/components/HistoricalLog';
import { LogModal } from '@/components/LogModal';
import { ImportModal } from '@/components/ImportModal';
import type { ParsedRow } from '@/lib/csv';

function App() {
  const [allWorkouts, setAllWorkouts] = useState<Workout[]>([]);
  const [cycles, setCycles] = useState<GoalCycle[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [modalType, setModalType] = useState<WorkoutType | null>(null);
  const [showImport, setShowImport] = useState(false);

  async function loadWorkouts() {
    const [workoutsRes, cyclesRes] = await Promise.all([
      supabase.from('workouts').select('*').order('created_at', { ascending: false }),
      supabase.from('goal_cycles').select('*').order('completed_at', { ascending: false }),
    ]);

    if (workoutsRes.error) {
      setLoadError(true);
    } else {
      setLoadError(false);
      setAllWorkouts(workoutsRes.data ?? []);
    }
    if (!cyclesRes.error) {
      setCycles(cyclesRes.data ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadWorkouts();
  }, []);

  async function handleSubmit(value: number, unit: Unit, date: string) {
    if (!modalType) return;
    const distanceKm = unit === 'mi' ? value * MILE_TO_KM : value;
    const created_at = new Date(date + 'T12:00:00').toISOString();
    const { error } = await supabase.from('workouts').insert({
      type: modalType,
      distance_km: distanceKm,
      original_value: value,
      original_unit: unit,
      created_at,
    });
    if (error) throw error;
    await loadWorkouts();
  }

  async function handleImport(rows: ParsedRow[]) {
    const { error } = await supabase.from('workouts').insert(rows);
    if (error) throw error;
    await loadWorkouts();
  }

  async function handleDelete(ids: string[]) {
    const prev = allWorkouts;
    setAllWorkouts((w) => w.filter((x) => !ids.includes(x.id)));
    const { error } = await supabase.from('workouts').delete().in('id', ids);
    if (error) setAllWorkouts(prev);
  }

  const now = new Date();
  const weekStart = startOfWeek(now).toISOString();
  const weekEnd = endOfWeek(now).toISOString();
  const monthStart = startOfMonth(now).toISOString();
  const monthEnd = endOfMonth(now).toISOString();
  const yearStart = startOfYear(now).toISOString();
  const yearEnd = endOfYear(now).toISOString();

  const weekWorkouts = allWorkouts.filter(
    (w) => w.created_at >= weekStart && w.created_at < weekEnd
  );
  const monthWorkouts = allWorkouts.filter(
    (w) => w.created_at >= monthStart && w.created_at < monthEnd
  );
  const yearWorkouts = allWorkouts.filter(
    (w) => w.created_at >= yearStart && w.created_at < yearEnd
  );

  const totalKm = weekWorkouts.reduce((sum, w) => sum + Number(w.distance_km), 0);
  const monthKm = monthWorkouts.reduce((sum, w) => sum + Number(w.distance_km), 0);
  const yearKm = yearWorkouts.reduce((sum, w) => sum + Number(w.distance_km), 0);
  const allTimeKm = allWorkouts.reduce((sum, w) => sum + Number(w.distance_km), 0);

  const hiitCount = allWorkouts.filter((w) => w.type === 'hiit').length;
  const allTimeClasses = BASE_CLASSES_COUNT + hiitCount;

  const sortedByDate = [...allWorkouts].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );
  const sinceDate = sortedByDate.length > 0 ? sortedByDate[0].created_at : null;

  return (
    <div className="min-h-screen bg-arcade-black text-arcade-dim scanlines">
      <div className="mx-auto max-w-md px-4 py-8 sm:py-10">
        <header className="text-center mb-8">
          <h1 className="text-arcade-orange text-glow-orange text-[18px] sm:text-[21px] leading-[1.3]">
            STELIN_RUNS_THIS_TOWN
            <br />
            <span className="text-[13px] sm:text-[16px]">: // COMPOUND EFFECT //</span>
            <br />
            <span className="text-[13px] sm:text-[16px]">CHAMPAGNE BLESSINGS</span>
          </h1>
          <p className="mt-3 text-[11px] text-arcade-orange text-glow-orange">
            RUN + ROW + HIIT * 20KM / WEEK
          </p>
        </header>

        <div className="space-y-6">
          <PowerMeter totalKm={totalKm} cycles={cycles} />

          <TotalsBar
            monthKm={monthKm}
            yearKm={yearKm}
            allTimeKm={allTimeKm}
            sinceDate={sinceDate}
            allTimeClasses={allTimeClasses}
          />

          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setModalType('run')}
              className="flex flex-col items-center gap-2 py-5 glass-panel-orange text-arcade-orange text-[11px] active:translate-y-[2px]"
            >
              <RunnerIcon size={26} className="text-arcade-orange" />
              LOG RUN
            </button>
            <button
              onClick={() => setModalType('row')}
              className="flex flex-col items-center gap-2 py-5 glass-panel text-arcade-orange text-[11px] border border-arcade-orange/30 active:translate-y-[2px]"
            >
              <Sailboat size={26} className="text-arcade-orange" />
              LOG ROW
            </button>
            <button
              onClick={() => setModalType('hiit')}
              className="flex flex-col items-center gap-2 py-5 glass-panel text-arcade-orange text-[11px] border border-arcade-orange/30 active:translate-y-[2px]"
            >
              <span className="text-arcade-orange text-[22px] font-bold leading-none">₿</span>
              BARRY'S HIIT
            </button>
          </div>

          <button
            onClick={() => setShowImport(true)}
            className="w-full py-3 text-[11px] glass-panel text-arcade-orange hover:text-arcade-orange border border-arcade-dim flex items-center justify-center gap-2"
          >
            <Upload size={14} strokeWidth={3} />
            IMPORT CSV
          </button>

          {loading ? (
            <p className="text-center text-[11px] text-arcade-orange animate-blink py-6">
              LOADING...
            </p>
          ) : loadError ? (
            <div className="glass-panel p-5 text-center">
              <p className="text-[11px] text-arcade-red animate-blink mb-4">
                CONNECTION LOST
              </p>
              <button
                onClick={() => {
                  setLoading(true);
                  loadWorkouts();
                }}
                className="py-3 px-4 text-[11px] bg-arcade-orange text-arcade-black"
              >
                RETRY
              </button>
            </div>
          ) : (
            <>
              <HighScoreList workouts={weekWorkouts} />
              <HistoricalLog workouts={allWorkouts} onDelete={handleDelete} />
            </>
          )}
        </div>

      </div>

      {showImport && (
        <ImportModal
          onClose={() => setShowImport(false)}
          onImport={handleImport}
        />
      )}

      {modalType && (
        <LogModal
          type={modalType}
          onClose={() => setModalType(null)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

export default App;
