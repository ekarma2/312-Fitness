import { useState, useEffect } from 'react';
import { getGoals, logProgress } from '../goalsApi';
import ProgressCard from '../components/ProgressCard';

function ProgressPage() {
  const [goals, setGoals] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getGoals()
      .then(setGoals)
      .catch((err) => setError(err.message))
      .finally(() => setLoaded(true));
  }, []);

  async function handleLog(id, amount) {
    try {
      await logProgress(id, amount);
      setGoals(await getGoals());
      setError('');
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  const reachedCount = goals.filter((goal) => goal.current_value >= goal.target_value).length;

  return (
    <div>
      <h1>Progress</h1>

      {goals.length > 0 && (
        <p className="progress-summary">
          Goals reached: {reachedCount} of {goals.length}
        </p>
      )}

      {error && <p className="error">{error}</p>}
      {loaded && goals.length === 0 && !error && <p>You have no goals yet. Add one on the Goals page.</p>}

      <div className="progress-list">
        {goals.map((goal) => (
          <ProgressCard key={goal.id} goal={goal} onLog={handleLog} />
        ))}
      </div>
    </div>
  );
}

export default ProgressPage;
