/*
# Create workouts table (single-tenant cardio tracker)

1. New Tables
   - `workouts`
     - `id` (uuid, primary key) - unique workout id
     - `type` (text, not null) - either 'run' or 'row'
     - `distance_km` (numeric, not null) - distance normalized to kilometers, used for weekly totals
     - `original_value` (numeric, not null) - distance value exactly as the user entered it
     - `original_unit` (text, not null) - unit the user logged in, either 'mi' or 'km'
     - `created_at` (timestamptz, default now()) - when the workout was logged

2. Security
   - Enable RLS on `workouts`.
   - This is a single-user personal tracker with no sign-in, so data is intentionally shared.
   - Allow anon + authenticated full CRUD so the anon-key frontend can read and write.

3. Notes
   1. Distances are always stored normalized to km in `distance_km` so weekly totals are simple sums.
   2. The original value and unit are preserved so the history can display exactly what was entered.
*/

CREATE TABLE IF NOT EXISTS workouts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL CHECK (type IN ('run', 'row')),
  distance_km numeric NOT NULL CHECK (distance_km >= 0),
  original_value numeric NOT NULL CHECK (original_value >= 0),
  original_unit text NOT NULL CHECK (original_unit IN ('mi', 'km')),
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS workouts_created_at_idx ON workouts (created_at);

ALTER TABLE workouts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_workouts" ON workouts;
CREATE POLICY "anon_select_workouts" ON workouts FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_workouts" ON workouts;
CREATE POLICY "anon_insert_workouts" ON workouts FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_workouts" ON workouts;
CREATE POLICY "anon_update_workouts" ON workouts FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_workouts" ON workouts;
CREATE POLICY "anon_delete_workouts" ON workouts FOR DELETE
  TO anon, authenticated USING (true);
