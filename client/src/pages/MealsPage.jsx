import { useState, useEffect } from 'react';
import { getMeals, createMeal, updateMeal, deleteMeal } from '../mealsApi';
import MealForm from '../components/MealForm';
import { groupByDay, formatDay, describeMeal } from '../mealHelpers';

function MealsPage() {
  const [meals, setMeals] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

 
  useEffect(() => {
    getMeals()
      .then(setMeals)
      .catch((err) => setError(err.message))
      .finally(() => setLoaded(true));
  }, []);

  
  async function handleAdd(values) {
    try {
      await createMeal(values);
      setMeals(await getMeals());
      setError('');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  
  async function handleEdit(id, values) {
    try {
      await updateMeal(id, values);
      setMeals(await getMeals());
      setEditingId(null);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  
  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this meal?')) {
      return;
    }

    try {
      await deleteMeal(id);
      setMeals(await getMeals());
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  
  const days = groupByDay(meals);

  return (
    <div>
      <h1>Meal logs</h1>

      <h2>Log a meal</h2>

      <MealForm onSave={handleAdd} />

      {error && <p className="error">{error}</p>}

      <h2>Your meals</h2>

      {!loaded && <p>Loading meals...</p>}

      {loaded && meals.length === 0 && (
        <p>No meals logged yet. Add your first meal above!</p>
      )}

      {days.map((day) => (
        <div className="meal-day" key={day.date}>
          <h3>{formatDay(day.date)}</h3>

          <p>
            Total: {day.calories} calories | {day.protein} g protein
          </p>

          {day.meals.map((meal) => (
            <div className="meal-card" key={meal.id}>
              {editingId === meal.id ? (
                <MealForm
                  meal={meal}
                  onSave={(values) => handleEdit(meal.id, values)}
                  onCancel={() => setEditingId(null)}
                />
              ) : (
                <div>
                  <h4>{meal.meal_name}</h4>

                  <p>{describeMeal(meal)}</p>

                  <button
                    className="button"
                    onClick={() => setEditingId(meal.id)}
                  >
                    Edit
                  </button>

                  <button
                    className="button"
                    onClick={() => handleDelete(meal.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default MealsPage;
