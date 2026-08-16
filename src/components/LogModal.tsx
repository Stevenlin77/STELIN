import { useState } from 'react';
import { X } from 'lucide-react';
import type { Unit, WorkoutType } from '@/lib/supabase';
import { HIIT_KM_VALUE } from '@/lib/week';

function todayISO(): string {
  const d = new Date();
  const off = d.getTimezoneOffset();
  const local = new Date(d.getTime() - off * 60000);
  return local.toISOString().slice(0, 10);
}

interface LogModalProps {
  type: WorkoutType;
  onClose: () => void;
  onSubmit: (value: number, unit: Unit, date: string) => Promise<void>;
}

export function LogModal({ type, onClose, onSubmit }: LogModalProps) {
  const [value, setValue] = useState('');
  const [unit, setUnit] = useState<Unit>('km');
  const [date, setDate] = useState(todayISO());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isHIIT = type === 'hiit';
  const accent = 'text-arcade-orange text-glow-orange';
  const label = type === 'run' ? 'LOG RUN' : type === 'row' ? 'LOG ROW' : "BARRY'S HIIT";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date) {
      setError('PICK A DATE');
      return;
    }
    setSaving(true);
    setError('');
    try {
      if (isHIIT) {
        await onSubmit(HIIT_KM_VALUE, 'km', date);
      } else {
        const num = parseFloat(value);
        if (!Number.isFinite(num) || num <= 0) {
          setError('ENTER A DISTANCE');
          setSaving(false);
          return;
        }
        await onSubmit(num, unit, date);
      }
      onClose();
    } catch {
      setError('SAVE FAILED');
      setSaving(false);
    }
  }

  const inputClass = `w-full bg-arcade-black text-arcade-orange text-glow-orange text-sm px-3 py-3 border border-arcade-dim focus:border-arcade-orange outline-none`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 scanlines">
      <div className="w-full max-w-sm glass-panel p-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className={`text-[14px] ${accent}`}>{label}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-arcade-dim hover:text-arcade-red"
          >
            <X size={18} strokeWidth={3} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="block text-[11px] text-arcade-orange mb-2">
            DATE
          </label>
          <input
            type="date"
            value={date}
            max={todayISO()}
            onChange={(e) => setDate(e.target.value)}
            className={`${inputClass} mb-5`}
          />

          {isHIIT ? (
            <div className="bg-arcade-black/50 border border-arcade-dim px-3 py-4 mb-2">
              <p className="text-[11px] text-arcade-orange text-center">
                AUTO-LOGGED: {HIIT_KM_VALUE}.00 KM
              </p>
              <p className="text-[10px] text-arcade-orange/70 text-center mt-2">
                EACH CLASS = {HIIT_KM_VALUE} KM
              </p>
            </div>
          ) : (
            <>
              <label className="block text-[11px] text-arcade-orange mb-2">
                DISTANCE
              </label>
              <input
                inputMode="decimal"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="0.0"
                className={`${inputClass} mb-5`}
              />

              <div className="mb-2">
                <p className="text-[11px] text-arcade-orange mb-2">UNIT SELECT</p>
                <div className="flex border border-arcade-dim bg-arcade-black">
                  {(['km', 'mi'] as Unit[]).map((u) => {
                    const active = unit === u;
                    return (
                      <button
                        key={u}
                        type="button"
                        onClick={() => setUnit(u)}
                        className={`flex-1 py-3 text-[12px] transition-none ${
                          active
                            ? 'bg-arcade-orange text-arcade-black'
                            : 'text-arcade-orange hover:text-arcade-orange'
                        }`}
                      >
                        {u.toUpperCase()}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {error && (
            <p className="mt-4 text-[11px] text-arcade-red text-center animate-blink">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={saving}
            className="mt-6 w-full py-4 text-[12px] border border-arcade-dim active:translate-y-[2px] disabled:opacity-50 bg-arcade-orange text-arcade-black"
          >
            {saving ? 'SAVING...' : 'EXECUTE TRADE'}
          </button>
        </form>
      </div>
    </div>
  );
}
