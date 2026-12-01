function HomePage({ onNavigate }) {
  return (
    <div className="home">
      <h1>Welcome to FitTrack</h1>
      <p className="home-intro">
        Choose a workout plan that fits your goal, then log your meals to keep
        track of what you eat.
      </p>

      <div className="home-actions">
        <button className="button primary" onClick={() => onNavigate('Workouts')}>
          Browse workout plans
        </button>
        <button className="button" onClick={() => onNavigate('Meals')}>
          Log a meal
        </button>
      </div>
    </div>
  );
}

export default HomePage;
