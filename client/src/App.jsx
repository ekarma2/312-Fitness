import { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import WorkoutPlansPage from './pages/WorkoutPlansPage';
import GoalsPage from './pages/GoalsPage';
import ProgressPage from './pages/ProgressPage';
import MealsPage from './pages/MealsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  return (
    <div>
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="page">
        {currentPage === 'Home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'Workouts' && <WorkoutPlansPage />}
        {currentPage === 'Goals' && <GoalsPage />}
        {currentPage === 'Progress' && <ProgressPage />}
        {currentPage === 'Meals' && <MealsPage />}
      </main>
    </div>
  );
}

export default App;
