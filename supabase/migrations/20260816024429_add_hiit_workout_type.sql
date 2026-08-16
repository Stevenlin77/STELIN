/*
# Add 'hiit' workout type for Barry's HIIT classes

1. Alter the `type` CHECK constraint to allow 'hiit' alongside 'run' and 'row'
2. Barry's HIIT classes are auto-valued at 3km each
*/

ALTER TABLE workouts DROP CONSTRAINT IF EXISTS workouts_type_check;

ALTER TABLE workouts ADD CONSTRAINT workouts_type_check
  CHECK (type IN ('run', 'row', 'hiit'));
