import { useState, useEffect } from 'react';
import { getGoals, createGoal, updateGoal, deleteGoal } from '../goalsApi';
import GoalForm from '../components/GoalForm';

function GoalsPage() {
  const [goals, setGoals] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getGoals()
      .then(setGoals)
      .catch((err) => setError(err.message))
      .finally(() => setLoaded(true));
  }, []);

  async function handleAdd(values) {
    try {
      await createGoal(values);
      setGoals(await getGoals());
      setError('');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleEdit(id, values) {
    try {
      await updateGoal(id, values);
      setGoals(await getGoals());
      setEditingId(null);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this goal?')) return;

    try {
      await deleteGoal(id);
      setGoals(await getGoals());
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Goals</h1>

      <h2 className="section-title">Add a goal</h2>
      <GoalForm onSave={handleAdd} />

      {error && <p className="error">{error}</p>}

      <h2 className="section-title">Your goals</h2>
      {loaded && goals.length === 0 && !error && <p>No goals yet. Add your first one above.</p>}

      <ul className="goal-list">
        {goals.map((goal) =>
          editingId === goal.id ? (
            <li key={goal.id} className="goal-item">
              <GoalForm
                goal={goal}
                onSave={(values) => handleEdit(goal.id, values)}
                onCancel={() => setEditingId(null)}
              />
            </li>
          ) : (
            <li key={goal.id} className="goal-item">
              <div>
                <h3>{goal.title}</h3>
                <p>
                  Target: {goal.target_value.toLocaleString()} {goal.unit}
                </p>
                <p>
                  Progress: {goal.current_value.toLocaleString()} {goal.unit}
                </p>
              </div>

              <div className="goal-actions">
                <button className="button" onClick={() => setEditingId(goal.id)}>
                  Edit
                </button>
                <button className="button danger" onClick={() => handleDelete(goal.id)}>
                  Delete
                </button>
              </div>
            </li>
          )
        )}
      </ul>
    </div>
  );
}

export default GoalsPage;
