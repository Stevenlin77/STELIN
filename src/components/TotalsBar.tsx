import { formatDate } from '@/lib/week';

interface TotalsBarProps {
  monthKm: number;
  yearKm: number;
  allTimeKm: number;
  sinceDate: string | null;
  allTimeClasses: number;
}

export function TotalsBar({ monthKm, yearKm, allTimeKm, sinceDate, allTimeClasses }: TotalsBarProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <div className="glass-panel p-3 text-center">
        <p className="text-[9px] text-arcade-orange mb-2">MONTH</p>
        <p className="text-[14px] text-arcade-orange text-glow-orange">
          {monthKm.toFixed(1)}
        </p>
        <p className="text-[8px] text-arcade-orange mt-1">KM</p>
      </div>
      <div className="glass-panel p-3 text-center">
        <p className="text-[9px] text-arcade-orange mb-2">YEAR</p>
        <p className="text-[14px] text-arcade-orange text-glow-orange">
          {yearKm.toFixed(1)}
        </p>
        <p className="text-[8px] text-arcade-orange mt-1">KM</p>
      </div>
      <div className="glass-panel p-3 text-center">
        <p className="text-[9px] text-arcade-orange mb-2">ALL TIME</p>
        <p className="text-[14px] text-arcade-orange text-glow-orange">
          {allTimeKm.toFixed(1)}
        </p>
        <p className="text-[8px] text-arcade-orange mt-1">
          {sinceDate ? `SINCE ${formatDate(sinceDate)}` : 'KM'}
        </p>
      </div>
      <div className="glass-panel p-3 text-center">
        <p className="text-[9px] text-arcade-orange mb-2">CLASSES</p>
        <p className="text-[14px] text-arcade-orange text-glow-orange">
          {allTimeClasses}
        </p>
        <p className="text-[8px] text-arcade-orange mt-1">ALL-TIME</p>
      </div>
    </div>
  );
}
