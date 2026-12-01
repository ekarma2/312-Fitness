CREATE TABLE IF NOT EXISTS goals
(
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL,
  goal_type VARCHAR(30) NOT NULL
    CHECK (goal_type IN ('weight_loss', 'muscle_gain', 'recovery', 'steps', 'workout_streak', 'custom')),
  title VARCHAR(100) NOT NULL,
  target_value NUMERIC(8,1) CHECK (target_value >= 0),
  current_value NUMERIC(8,1) NOT NULL DEFAULT 0 CHECK (current_value >= 0),
  unit VARCHAR(20),
  deadline DATE,
  status VARCHAR(15) NOT NULL DEFAULT 'active'
    CHECK (status IN ('active', 'completed', 'abandoned')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
