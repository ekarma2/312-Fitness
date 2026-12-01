import { useState } from 'react';
import { today } from '../mealHelpers';

function MealForm({ meal, onSave, onCancel }) {
  const [name, setName] = useState(meal ? meal.meal_name : '');
  const [calories, setCalories] = useState(meal && meal.calories !== null ? meal.calories : '');
  const [protein, setProtein] = useState(meal && meal.protein_g !== null ? Number(meal.protein_g) : '');
  const [date, setDate] = useState(meal ? meal.logged_on.slice(0, 10) : today());

  async function handleSubmit(event) {
    event.preventDefault();

    const saved = await onSave({
      meal_name: name.trim(),
      calories: calories === '' ? null : Number(calories),
      protein_g: protein === '' ? null : Number(protein),
      logged_on: date,
    });

    if (saved && !meal) {
      setName('');
      setCalories('');
      setProtein('');
    }
  }

  return (
    <form className="meal-form" onSubmit={handleSubmit}>
      <label>
        Meal
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Chicken and rice"
          maxLength="100"
          required
        />
      </label>

      <label>
        Calories
        <input
          type="number"
          min="0"
          step="1"
          value={calories}
          onChange={(event) => setCalories(event.target.value)}
          placeholder="550"
        />
      </label>

      <label>
        Protein (g)
        <input
          type="number"
          min="0"
          step="0.1"
          value={protein}
          onChange={(event) => setProtein(event.target.value)}
          placeholder="40"
        />
      </label>

      <label>
        Date
        <input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
      </label>

      <div className="form-buttons">
        <button type="submit" className="button primary">
          Save meal
        </button>
        {onCancel && (
          <button type="button" className="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default MealForm;
