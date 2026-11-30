CREATE TABLE IF NOT EXISTS workout_plans
(
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  goal VARCHAR(20) NOT NULL CHECK (goal IN ('weight_loss', 'muscle_gain', 'recovery')),
  workout_type VARCHAR(20) NOT NULL,  
  difficulty VARCHAR(20) NOT NULL,    
  equipment VARCHAR(50) NOT NULL,     
  description TEXT
);

CREATE TABLE IF NOT EXISTS plan_days
(
  id SERIAL PRIMARY KEY,
  plan_id INTEGER NOT NULL REFERENCES workout_plans(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL CHECK (day_number BETWEEN 1 AND 7),  
  exercise VARCHAR(100) NOT NULL,
  minutes INTEGER NOT NULL DEFAULT 0 CHECK (minutes >= 0),
  is_rest_day BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (plan_id, day_number)  
);

