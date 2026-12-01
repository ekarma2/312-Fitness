import { useState, useEffect } from 'react';
import { getVideo, getVideos, getFolders, saveToFolder } from '../videosApi';
import { toEmbedUrl, thumbnailUrl, formatDuration } from '../videoHelpers';
import useFavorites from '../useFavorites';

function VideoPlayerPage({ videoId, onSelectVideo, onBack }) {
  const [video, setVideo] = useState(null);
  const [others, setOthers] = useState([]);
  const [folders, setFolders] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { favoriteIds, toggleFavorite, error: favoriteError } = useFavorites();

  useEffect(() => {
    Promise.all([getVideo(videoId), getVideos(), getFolders()])
      .then(([current, all, allFolders]) => {
        setVideo(current);
        setOthers(all.filter((v) => v.id !== current.id));
        setFolders(allFolders.filter((f) => !f.is_favorites));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoaded(true));
  }, [videoId]);

  async function handleSaveToFolder(e) {
    const folderId = Number(e.target.value);
    if (!folderId) return;

    try {
      await saveToFolder(folderId, video.id);
      const folder = folders.find((f) => f.id === folderId);
      setMessage(`Saved to ${folder.name}`);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  const embedUrl = video ? toEmbedUrl(video.url) : null;
  const isFavorite = video ? favoriteIds.has(video.id) : false;

  return (
    <div>
      <button className="video-back" onClick={onBack}>
        ← Back to workout videos
      </button>

      {!loaded && <p>Loading...</p>}
      {(error || favoriteError) && <p className="error">{error || favoriteError}</p>}

      {video && (
        <div className="player-layout">
          <div>
            {embedUrl ? (
              <iframe
                className="player-frame"
                src={embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <p className="error">
                This video can&apos;t be played here.{' '}
                <a href={video.url} target="_blank" rel="noreferrer">Open it on YouTube</a>
              </p>
            )}

            <h1>{video.title}</h1>
            <p className="player-description">{video.description}</p>

            <div className="video-meta">
              <span className="video-tag">{video.topic}</span>
              <span className="video-tag">{video.difficulty}</span>
              <span className="video-tag">{formatDuration(video.duration_minutes)}</span>
              {video.tags.map((tag) => (
                <span key={tag} className="video-tag">{tag}</span>
              ))}
            </div>

            <div className="player-actions">
              <button
                className={isFavorite ? 'button primary' : 'button'}
                onClick={() => toggleFavorite(video.id)}
              >
                {isFavorite ? '♥ In favorites' : '♡ Add to favorites'}
              </button>

              <select value="" onChange={handleSaveToFolder} aria-label="Save to folder">
                <option value="">Save to folder...</option>
                {folders.map((f) => (
                  <option key={f.id} value={f.id}>{f.name}</option>
                ))}
              </select>
            </div>

            {message && <p className="player-message">{message}</p>}
          </div>

          <aside>
            <h2 className="section-title">More videos</h2>
            {others.map((other) => (
              <button
                key={other.id}
                className="more-video"
                onClick={() => onSelectVideo(other.id)}
              >
                <span className="more-thumb">
                  {thumbnailUrl(other.url) && <img src={thumbnailUrl(other.url)} alt="" />}
                </span>
                <span>
                  <strong>{other.title}</strong>
                  <small>{other.topic} · {formatDuration(other.duration_minutes)}</small>
                </span>
              </button>
            ))}
          </aside>
        </div>
      )}
    </div>
  );
}

export default VideoPlayerPage;
