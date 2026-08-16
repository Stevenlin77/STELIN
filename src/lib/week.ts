export const MILE_TO_KM = 1.609;
export const WEEKLY_GOAL_KM = 20;
export const HIIT_KM_VALUE = 3;
export const BASE_CLASSES_COUNT = 85;

export function startOfWeek(date = new Date()): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diff = (day + 6) % 7;
  d.setDate(d.getDate() - diff);
  return d;
}

export function endOfWeek(date = new Date()): Date {
  const start = startOfWeek(date);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return end;
}

export function startOfMonth(date = new Date()): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(1);
  return d;
}

export function endOfMonth(date = new Date()): Date {
  const start = startOfMonth(date);
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);
  return end;
}

export function startOfYear(date = new Date()): Date {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setMonth(0, 1);
  return d;
}

export function endOfYear(date = new Date()): Date {
  const start = startOfYear(date);
  const end = new Date(start);
  end.setFullYear(end.getFullYear() + 1);
  return end;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const yy = String(d.getFullYear()).slice(2);
  return `${mm}/${dd}/${yy}`;
}

export function formatKm(km: number): string {
  return `${km.toFixed(2)} KM`;
}

export function formatMonthDay(date: Date): string {
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return `${months[date.getMonth()]} ${String(date.getDate()).padStart(2, '0')}`;
}

export function formatWeekRange(date = new Date()): string {
  const start = startOfWeek(date);
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  return `${formatMonthDay(start)} - ${formatMonthDay(end)}`;
}
