/*
# Create goal_cycles table for tracking 20km goal completions

1. New Tables
   - `goal_cycles`
     - `id` (uuid, primary key)
     - `completed_at` (timestamptz, default now()) - when the 20km goal was hit
     - `period_start` (timestamptz, not null) - start of the cycle period (the week Monday)
     - `period_end` (timestamptz, not null) - end of the cycle period (when goal was hit)
     - `total_km` (numeric, not null) - total km that completed this cycle

2. Security
   - Enable RLS on `goal_cycles`.
   - Single-tenant no-auth app, data intentionally shared.
   - Allow anon + authenticated full CRUD.

3. Notes
   1. Each time the user hits 20km in a week, a row is inserted here.
   2. The count of rows = number of times the goal has been completed.
*/

CREATE TABLE IF NOT EXISTS goal_cycles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  completed_at timestamptz DEFAULT now(),
  period_start timestamptz NOT NULL,
  period_end timestamptz NOT NULL,
  total_km numeric NOT NULL
);

ALTER TABLE goal_cycles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_goal_cycles" ON goal_cycles;
CREATE POLICY "anon_select_goal_cycles" ON goal_cycles FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_goal_cycles" ON goal_cycles;
CREATE POLICY "anon_insert_goal_cycles" ON goal_cycles FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_goal_cycles" ON goal_cycles;
CREATE POLICY "anon_delete_goal_cycles" ON goal_cycles FOR DELETE
  TO anon, authenticated USING (true);
