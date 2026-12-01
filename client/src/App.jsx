import { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import WorkoutPlansPage from './pages/WorkoutPlansPage';
import GoalsPage from './pages/GoalsPage';
import ProgressPage from './pages/ProgressPage';
import MealsPage from './pages/MealsPage';
import VideoLibraryPage from './pages/VideoLibraryPage';
import VideoPlayerPage from './pages/VideoPlayerPage';
import SavedVideosPage from './pages/SavedVideosPage';

function App() 
{
  const [currentPage, setCurrentPage] = useState('Home');
  const [selectedVideoId, setSelectedVideoId] = useState(null);

  // Open the player for a video (called from the library, saved page and player sidebar)
  function openVideo(id) {
    setSelectedVideoId(id);
    setCurrentPage('Player');
  }

  return (
    <div>
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />

      <main className="page">
        {currentPage === 'Home' && <HomePage onNavigate={setCurrentPage} />}
        {currentPage === 'Workouts' && <WorkoutPlansPage />}
        {currentPage === 'Goals' && <GoalsPage />}
        {currentPage === 'Progress' && <ProgressPage />}
        {currentPage === 'Meals' && <MealsPage />}
        {currentPage === 'Videos' && <VideoLibraryPage onSelectVideo={openVideo} />}
        {currentPage === 'Saved' && <SavedVideosPage onSelectVideo={openVideo} />}
        {currentPage === 'Player' && (
          <VideoPlayerPage
            key={selectedVideoId}
            videoId={selectedVideoId}
            onSelectVideo={openVideo}
            onBack={() => setCurrentPage('Videos')}
          />
        )}
      </main>
    </div>
  );
}

export default App;
