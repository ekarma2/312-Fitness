import { useState, useEffect } from 'react';
import { getVideos } from '../videosApi';
import { formatDuration, thumbnailUrl } from '../videoHelpers';
import useFavorites from '../useFavorites';

const topics = [
  { value: '', label: 'All' },
  { value: 'yoga', label: 'Yoga' },
  { value: 'cardio', label: 'Cardio' },
  { value: 'strength', label: 'Strength' },
  { value: 'nutrition', label: 'Nutrition' },
];

function VideoLibraryPage({ onSelectVideo }) {
  const [videos, setVideos] = useState([]);
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('');
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const { favoriteIds, toggleFavorite, error: favoriteError } = useFavorites();

  useEffect(() => {
    // wait a moment after typing so we don't send a request per keystroke
    const timer = setTimeout(() => {
      getVideos({ q: search, topic })
        .then((data) => {
          setVideos(data);
          setError('');
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoaded(true));
    }, 250);

    return () => clearTimeout(timer);
  }, [search, topic]);

  return (
    <div>
      <h1>Workout videos</h1>
      <p className="video-subtitle">Find a workout or a little inspiration for your day.</p>

      <input
        className="video-search"
        type="search"
        placeholder="Search yoga, leg-day, keto..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search videos"
      />

      <div className="filters">
        {topics.map((t) => (
          <button
            key={t.label}
            className="filter"
            aria-pressed={t.value === topic}
            onClick={() => setTopic(t.value)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {(error || favoriteError) && <p className="error">{error || favoriteError}</p>}

      {loaded && !error && (
        <p className="video-count">
          {videos.length} {videos.length === 1 ? 'video' : 'videos'}
        </p>
      )}

      {loaded && !error && videos.length === 0 && (
        <p className="video-empty">No results found. Try another keyword or choose a different topic.</p>
      )}

      <div className="video-grid">
        {videos.map((video) => {
          const thumb = thumbnailUrl(video.url);
          const isFavorite = favoriteIds.has(video.id);

          return (
            <div key={video.id} className="video-card">
              <button
                className="video-thumb"
                onClick={() => onSelectVideo(video.id)}
                aria-label={`Play ${video.title}`}
              >
                {thumb ? <img src={thumb} alt="" /> : <span className="video-play">▶</span>}
                <span className="video-duration">{formatDuration(video.duration_minutes)}</span>
              </button>

              <button
                className="video-heart"
                aria-pressed={isFavorite}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                onClick={() => toggleFavorite(video.id)}
              >
                {isFavorite ? '♥' : '♡'}
              </button>

              <div className="video-info">
                <button className="video-title" onClick={() => onSelectVideo(video.id)}>
                  {video.title}
                </button>
                <div className="video-meta">
                  <span className="video-tag">{video.topic}</span>
                  <span>{video.difficulty}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default VideoLibraryPage;
