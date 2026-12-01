export function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function formatDay(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function groupByDay(meals) {
  const days = [];

  meals.forEach((meal) => {
    const date = meal.logged_on.slice(0, 10); // the first 10 characters are YYYY-MM-DD
    let day = days.find((d) => d.date === date);

    if (!day) {
      day = { date, meals: [], calories: 0, protein: 0 };
      days.push(day);
    }

    day.meals.push(meal);
    day.calories += meal.calories || 0;
    day.protein = Math.round((day.protein + (Number(meal.protein_g) || 0)) * 10) / 10;
  });

  return days;
}

export function describeMeal(meal) {
  const parts = [];
  if (meal.calories !== null) parts.push(`${meal.calories} calories`);
  if (meal.protein_g !== null) parts.push(`${Number(meal.protein_g)} g protein`);
  return parts.join(', ');
}
