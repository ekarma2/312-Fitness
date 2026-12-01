import { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import WorkoutPlansPage from './pages/WorkoutPlansPage';
import MealsPage from './pages/MealsPage';

function App() {
  const [currentPage, setCurrentPage] = useState('Home');

  return (
    <div>
      {}
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      {}
      <main className="page">
        {currentPage === 'Home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'Workouts' && <WorkoutPlansPage />}
        {currentPage === 'Meals' && <MealsPage />}
      </main>
    </div>
  );
}

export default App;
