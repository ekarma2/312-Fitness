import { useState } from 'react';

function GoalForm({ goal, onSave, onCancel }) {
  const [title, setTitle] = useState(goal ? goal.title : '');
  const [targetValue, setTargetValue] = useState(goal ? goal.target_value : '');
  const [unit, setUnit] = useState(goal ? goal.unit : '');
  const [currentValue, setCurrentValue] = useState(goal ? goal.current_value : 0);

  async function handleSubmit(event) {
    event.preventDefault();

    const saved = await onSave({
      title: title.trim(),
      target_value: Number(targetValue),
      unit: unit.trim(),
      current_value: Number(currentValue),
    });

    if (saved && !goal) {
      setTitle('');
      setTargetValue('');
      setUnit('');
      setCurrentValue(0);
    }
  }

  return (
    <form className="goal-form" onSubmit={handleSubmit}>
      <label>
        Goal name
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Walk 10,000 steps"
          required
        />
      </label>

      <label>
        Target
        <input
          type="number"
          min="1"
          value={targetValue}
          onChange={(event) => setTargetValue(event.target.value)}
          placeholder="10000"
          required
        />
      </label>

      <label>
        Unit
        <input
          type="text"
          value={unit}
          onChange={(event) => setUnit(event.target.value)}
          placeholder="steps"
          required
        />
      </label>

      <label>
        Progress so far
        <input
          type="number"
          min="0"
          value={currentValue}
          onChange={(event) => setCurrentValue(event.target.value)}
        />
      </label>

      <div className="form-buttons">
        <button type="submit" className="button primary">
          Save goal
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

export default GoalForm;
