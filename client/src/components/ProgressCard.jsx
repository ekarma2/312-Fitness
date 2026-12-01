import { useState } from 'react';

function ProgressCard({ goal, onLog }) {
  const [amount, setAmount] = useState('');

  const reached = goal.current_value >= goal.target_value;
  const percent = Math.min(100, Math.round((goal.current_value / goal.target_value) * 100));

  async function handleSubmit(event) {
    event.preventDefault();

    const saved = await onLog(goal.id, Number(amount));
    if (saved) setAmount('');
  }

  return (
    <div className="progress-card">
      <div className="progress-heading">
        <h3>{goal.title}</h3>
        <span className="progress-percent">{percent}%</span>
      </div>

      <progress value={goal.current_value} max={goal.target_value} aria-label={goal.title} />

      <p className="progress-text">
        {goal.current_value.toLocaleString()} of {goal.target_value.toLocaleString()} {goal.unit}
        {reached && <span className="goal-reached">Goal reached</span>}
      </p>

      <form className="log-form" onSubmit={handleSubmit}>
        <label>
          Add progress ({goal.unit})
          <input
            type="number"
            min="1"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            required
          />
        </label>
        <button type="submit" className="button">
          Log it
        </button>
      </form>
    </div>
  );
}

export default ProgressCard;
