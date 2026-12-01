CREATE TABLE IF NOT EXISTS meal_plan_days
(
  id SERIAL PRIMARY KEY,
  plan_id INTEGER NOT NULL REFERENCES workout_plans(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL CHECK (day_number BETWEEN 1 AND 7),
  breakfast VARCHAR(150) NOT NULL,
  lunch VARCHAR(150) NOT NULL,
  dinner VARCHAR(150) NOT NULL,
  snack VARCHAR(150) NOT NULL,
  calories INTEGER NOT NULL CHECK (calories >= 0),
  protein_g INTEGER NOT NULL CHECK (protein_g >= 0),
  UNIQUE (plan_id, day_number)
);
