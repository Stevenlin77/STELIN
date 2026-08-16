import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type WorkoutType = 'run' | 'row' | 'hiit';
export type Unit = 'mi' | 'km';

export interface Workout {
  id: string;
  type: WorkoutType;
  distance_km: number;
  original_value: number;
  original_unit: Unit;
  created_at: string;
}
