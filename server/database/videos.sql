CREATE TABLE IF NOT EXISTS videos
(
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  url VARCHAR(500) NOT NULL,
  topic VARCHAR(20) NOT NULL
    CHECK (topic IN ('yoga', 'cardio', 'strength', 'nutrition')),
  difficulty VARCHAR(20) NOT NULL DEFAULT 'beginner'
    CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
