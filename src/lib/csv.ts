import { MILE_TO_KM, HIIT_KM_VALUE } from '@/lib/week';
import type { Unit, WorkoutType } from '@/lib/supabase';

export interface ParsedRow {
  type: WorkoutType;
  distance_km: number;
  original_value: number;
  original_unit: Unit;
  created_at: string;
}

export interface ParseResult {
  rows: ParsedRow[];
  errors: string[];
}

function parseDate(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  // ISO format: 2024-01-15 or 2024-01-15T08:30:00
  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/);
  if (isoMatch) {
    const [, y, mo, d, h = '00', mi = '00', s = '00'] = isoMatch;
    const dt = new Date(Date.UTC(+y, +mo - 1, +d, +h, +mi, +s));
    if (!isNaN(dt.getTime())) return dt.toISOString();
  }

  // US format: M/D/YYYY or MM/DD/YYYY
  const usMatch = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (usMatch) {
    const [, mo, d, y] = usMatch;
    const dt = new Date(Date.UTC(+y, +mo - 1, +d));
    if (!isNaN(dt.getTime())) return dt.toISOString();
  }

  // Try Date constructor as last resort
  const dt = new Date(trimmed);
  if (!isNaN(dt.getTime())) return dt.toISOString();

  return null;
}

function parseCSVLine(line: string): string[] {
  const fields: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      fields.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields.map((f) => f.trim());
}

function normalizeType(raw: string): WorkoutType | null {
  const t = raw.toLowerCase().trim();
  if (t === 'run' || t === 'running') return 'run';
  if (t === 'row' || t === 'rowing') return 'row';
  if (t === 'hiit' || t === "barry's" || t === 'barrys' || t === 'barry') return 'hiit';
  return null;
}

function normalizeUnit(raw: string): Unit {
  const u = raw.toLowerCase().trim();
  return u === 'mi' || u === 'mile' || u === 'miles' ? 'mi' : 'km';
}

export function parseCSV(text: string): ParseResult {
  const lines = text.trim().split(/\r?\n/).filter((l) => l.trim());
  const errors: string[] = [];
  const rows: ParsedRow[] = [];

  if (lines.length === 0) {
    return { rows, errors: ['EMPTY FILE'] };
  }

  // Detect header
  const firstFields = parseCSVLine(lines[0]);
  const hasHeader = firstFields.some((f) =>
    /^(date|type|distance|unit)$/i.test(f)
  );

  const dataLines = hasHeader ? lines.slice(1) : lines;

  // Build column index map from header, or assume default order
  let dateIdx = 0;
  let typeIdx = 1;
  let distIdx = 2;
  let unitIdx = 3;

  if (hasHeader) {
    firstFields.forEach((f, i) => {
      const lower = f.toLowerCase();
      if (/^date/.test(lower)) dateIdx = i;
      else if (/^type/.test(lower)) typeIdx = i;
      else if (/^dist/.test(lower)) distIdx = i;
      else if (/^unit/.test(lower)) unitIdx = i;
    });
  }

  dataLines.forEach((line, i) => {
    const fields = parseCSVLine(line);
    const lineNum = i + (hasHeader ? 2 : 1);

    const dateStr = fields[dateIdx];
    const typeStr = typeIdx < fields.length ? fields[typeIdx] : '';
    const distStr = distIdx < fields.length ? fields[distIdx] : '';
    const unitStr = unitIdx < fields.length ? fields[unitIdx] : 'km';

    const created_at = parseDate(dateStr || '');
    if (!created_at) {
      errors.push(`ROW ${lineNum}: BAD DATE "${dateStr}"`);
      return;
    }

    const type = normalizeType(typeStr);
    if (!type) {
      errors.push(`ROW ${lineNum}: BAD TYPE "${typeStr}" (USE RUN, ROW, OR HIIT)`);
      return;
    }

    if (type === 'hiit') {
      rows.push({
        type,
        distance_km: HIIT_KM_VALUE,
        original_value: HIIT_KM_VALUE,
        original_unit: 'km',
        created_at,
      });
      return;
    }

    const original_value = parseFloat(distStr);
    if (!Number.isFinite(original_value) || original_value <= 0) {
      errors.push(`ROW ${lineNum}: BAD DISTANCE "${distStr}"`);
      return;
    }

    const original_unit = normalizeUnit(unitStr);
    const distance_km = original_unit === 'mi' ? original_value * MILE_TO_KM : original_value;

    rows.push({ type, distance_km, original_value, original_unit, created_at });
  });

  return { rows, errors };
}
