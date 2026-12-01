TRUNCATE meal_plan_days RESTART IDENTITY;

-- Plan 1: Beginner Fat Burn 
INSERT INTO meal_plan_days (plan_id, day_number, breakfast, lunch, dinner, snack, calories, protein_g) VALUES
(1, 1, 'Oatmeal with berries and a boiled egg', 'Grilled chicken salad with olive oil dressing', 'Baked salmon, brown rice, and steamed broccoli', 'Greek yogurt', 1700, 125),
(1, 2, 'Veggie omelet with whole-grain toast', 'Turkey and avocado wrap', 'Turkey chili with beans', 'Apple with peanut butter', 1700, 120),
(1, 3, 'Greek yogurt with berries and oats', 'Tuna salad on whole-grain bread', 'Tofu and vegetable stir-fry with rice', 'Carrots and hummus', 1650, 110),
(1, 4, 'Overnight oats with banana', 'Chicken and quinoa bowl', 'Baked cod, sweet potato, and green beans', 'Cottage cheese', 1700, 120),
(1, 5, 'Scrambled eggs with spinach', 'Lentil soup with a side salad', 'Grilled chicken with roasted vegetables', 'A handful of almonds', 1700, 115),
(1, 6, 'Whole-grain pancakes with berries', 'Bean and veggie burrito bowl', 'Shrimp stir-fry with cauliflower rice', 'Greek yogurt', 1750, 110),
(1, 7, 'Veggie egg scramble', 'Chicken noodle soup', 'Lean beef and vegetable skewers', 'An orange', 1700, 115);

-- Plan 2: Beginner Muscle Builder
INSERT INTO meal_plan_days (plan_id, day_number, breakfast, lunch, dinner, snack, calories, protein_g) VALUES
(2, 1, 'Four-egg omelet, oatmeal, and a banana', 'Chicken, rice, and black beans', 'Lean beef, pasta, and a side salad', 'Protein shake and peanut butter toast', 2800, 175),
(2, 2, 'Greek yogurt with granola and berries', 'Turkey and cheese sandwich with fruit', 'Salmon, potatoes, and green beans', 'Cottage cheese with pineapple', 2750, 170),
(2, 3, 'Scrambled eggs, toast, and avocado', 'Tuna pasta salad', 'Chicken stir-fry with rice', 'Trail mix and a glass of milk', 2800, 165),
(2, 4, 'Protein pancakes with a banana', 'Beef burrito bowl', 'Baked chicken thighs, sweet potato, and broccoli', 'Protein shake', 2850, 180),
(2, 5, 'Oatmeal with milk, nuts, and a boiled egg', 'Chicken and hummus wrap', 'Turkey meatballs with pasta', 'Yogurt with honey', 2800, 170),
(2, 6, 'Breakfast burrito with eggs and beans', 'Salmon rice bowl', 'Steak, roasted potatoes, and a side salad', 'Peanut butter and banana sandwich', 2900, 180),
(2, 7, 'French toast with eggs and fruit', 'Chicken pasta with vegetables', 'Pork loin, quinoa, and vegetables', 'Protein shake', 2800, 170);

-- Plan 3: Gentle Recovery Week 
INSERT INTO meal_plan_days (plan_id, day_number, breakfast, lunch, dinner, snack, calories, protein_g) VALUES
(3, 1, 'Oatmeal with berries and walnuts', 'Chicken and vegetable soup', 'Baked salmon, quinoa, and spinach', 'Banana with almond butter', 2200, 110),
(3, 2, 'Greek yogurt with berries and honey', 'Lentil and vegetable stew', 'Chicken, sweet potato, and green beans', 'A handful of almonds', 2150, 105),
(3, 3, 'Veggie omelet with whole-grain toast', 'Tuna and white bean salad', 'Turkey and vegetable stir-fry with rice', 'Orange slices and yogurt', 2200, 110),
(3, 4, 'Smoothie with spinach, banana, and protein powder', 'Chicken and avocado wrap', 'Baked cod, roasted potatoes, and broccoli', 'Hummus and carrots', 2200, 115),
(3, 5, 'Overnight oats with chia seeds', 'Rice bowl with beans and vegetables', 'Salmon, couscous, and asparagus', 'Berries and yogurt', 2250, 110),
(3, 6, 'Scrambled eggs with avocado toast', 'Minestrone soup with whole-grain bread', 'Chicken curry with rice', 'Mixed nuts', 2250, 105),
(3, 7, 'Whole-grain pancakes with berries', 'Turkey and vegetable soup', 'Baked chicken, roasted vegetables, and quinoa', 'Banana with peanut butter', 2200, 110);
