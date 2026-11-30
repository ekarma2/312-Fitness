TRUNCATE plan_days, workout_plans RESTART IDENTITY;

INSERT INTO workout_plans (name, goal, workout_type, difficulty, equipment, description) VALUES
('Beginner Fat Burn', 'weight_loss', 'cardio', 'beginner', 'none',
 'Walking, light cardio, and bodyweight circuits to build a steady calorie burn.'),
('Beginner Muscle Builder', 'muscle_gain', 'strength', 'beginner', 'dumbbells',
 'Three dumbbell strength days with rest in between so muscles can grow.'),
('Gentle Recovery Week', 'recovery', 'yoga', 'beginner', 'none',
 'Easy yoga, stretching, and walks to help the body recover and stay loose.');

-- Plan 1: Beginner Fat Burn
INSERT INTO plan_days (plan_id, day_number, exercise, minutes, is_rest_day) VALUES
(1, 1, 'Brisk walk or light jog', 30, FALSE),
(1, 2, 'Bodyweight circuit (squats, push-ups, planks)', 25, FALSE),
(1, 3, 'Rest day', 0, TRUE),
(1, 4, 'Cycling or fast walk', 35, FALSE),
(1, 5, 'Bodyweight circuit (lunges, mountain climbers, planks)', 25, FALSE),
(1, 6, 'Long walk outdoors', 45, FALSE),
(1, 7, 'Rest day', 0, TRUE);

-- Plan 2: Beginner Muscle Builder
INSERT INTO plan_days (plan_id, day_number, exercise, minutes, is_rest_day) VALUES
(2, 1, 'Upper body: dumbbell press, rows, curls', 45, FALSE),
(2, 2, 'Rest day', 0, TRUE),
(2, 3, 'Lower body: squats, lunges, deadlifts', 45, FALSE),
(2, 4, 'Rest day', 0, TRUE),
(2, 5, 'Full body dumbbell circuit', 40, FALSE),
(2, 6, 'Light walk', 20, FALSE),
(2, 7, 'Rest day', 0, TRUE);

-- Plan 3: Gentle Recovery Week
INSERT INTO plan_days (plan_id, day_number, exercise, minutes, is_rest_day) VALUES
(3, 1, 'Gentle yoga flow', 20, FALSE),
(3, 2, 'Easy walk', 20, FALSE),
(3, 3, 'Rest day', 0, TRUE),
(3, 4, 'Stretching and mobility', 20, FALSE),
(3, 5, 'Gentle yoga flow', 20, FALSE),
(3, 6, 'Easy walk', 30, FALSE),
(3, 7, 'Rest day', 0, TRUE);
