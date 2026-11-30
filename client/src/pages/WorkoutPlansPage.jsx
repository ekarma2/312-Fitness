import { useState, useEffect } from 'react';
import { API_URL } from '../api';

const goals = [
  { value: '', label: 'All' },
  { value: 'weight_loss', label: 'Weight loss' },
  { value: 'muscle_gain', label: 'Muscle gain' },
  { value: 'recovery', label: 'Recovery' },
];

function WorkoutPlansPage() {
  const [plans, setPlans] = useState([]); 
  const [goal, setGoal] = useState('');   
  const [error, setError] = useState(''); 


  useEffect(() => {
    async function loadPlans() {
      try {
        const url = goal
          ? `${API_URL}/workout-plans?goal=${goal}`
          : `${API_URL}/workout-plans`;

        const response = await fetch(url);
        if (!response.ok) throw new Error('Request failed');

        const data = await response.json();
        setPlans(data);
        setError('');
      } catch (err) {
        console.error(err);
        setError('Could not load workout plans. Check that the server is running.');
      }
    }

    loadPlans();
  }, [goal]);

  return (
    <div>
      <h1>Workout plans</h1>

      <div className="filters">
        {goals.map((g) => (
          <button
            key={g.label}
            className="filter"
            aria-pressed={g.value === goal}
            onClick={() => setGoal(g.value)}
          >
            {g.label}
          </button>
        ))}
      </div>

      {error && <p className="error">{error}</p>}

      <div className="plan-list">
        {plans.map((plan) => (
          <div key={plan.id} className="plan-card">
            <span className="plan-goal">{plan.goal.replace('_', ' ')}</span>
            <h2>{plan.name}</h2>
            <p>{plan.description}</p>
            <p className="plan-detail">Type: {plan.workout_type}</p>
            <p className="plan-detail">Level: {plan.difficulty}</p>
            <p className="plan-detail">Equipment: {plan.equipment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkoutPlansPage;
