import { useState, useEffect } from 'react';
import {
  getFolders, getFolderVideos, createFolder, deleteFolder, removeFromFolder,
} from '../videosApi';
import { formatDuration, thumbnailUrl } from '../videoHelpers';

function SavedVideosPage({ onSelectVideo }) 
{
  const [folders, setFolders] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [folder, setFolder] = useState(null);
  const [newName, setNewName] = useState('');
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getFolders()
      .then((list) => {
        setFolders(list);
        setSelectedId(list.find((f) => f.is_favorites).id);
      })
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (selectedId === null) return;
    getFolderVideos(selectedId)
      .then(setFolder)
      .catch((err) => setError(err.message));
  }, [selectedId]);

  async function handleCreate(e) {
    e.preventDefault();
    try {
      const created = await createFolder(newName);
      setFolders(await getFolders());
      setSelectedId(created.id);
      setNewName('');
      setCreating(false);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRemove(videoId) {
    try {
      await removeFromFolder(selectedId, videoId);
      setFolder(await getFolderVideos(selectedId));
      setFolders(await getFolders());
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeleteFolder() {
    if (!window.confirm(`Delete "${folder.name}"? The videos themselves are kept.`)) return;

    try {
      await deleteFolder(selectedId);
      const list = await getFolders();
      setFolders(list);
      setSelectedId(list.find((f) => f.is_favorites).id);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>My saved videos</h1>
      <p className="video-subtitle">Keep your go-to workouts together, ready when you are.</p>

      {error && <p className="error">{error}</p>}

      <div className="saved-layout">
        <aside>
          <h2 className="section-title">Folders</h2>
          {folders.map((f) => (
            <button
              key={f.id}
              className="folder-item"
              aria-pressed={f.id === selectedId}
              onClick={() => setSelectedId(f.id)}
            >
              <span>{f.is_favorites ? '♥' : '▸'} {f.name}</span>
              <span>{f.video_count}</span>
            </button>
          ))}

          {creating ? (
            <form className="folder-form" onSubmit={handleCreate}>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Weekend workouts"
                maxLength={50}
                required
                autoFocus
              />
              <div className="form-buttons">
                <button type="submit" className="button primary">Create</button>
                <button type="button" className="button" onClick={() => setCreating(false)}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button className="button" onClick={() => setCreating(true)}>+ Create folder</button>
          )}
        </aside>

        <section>
          {folder && (
            <>
              <div className="folder-heading">
                <h2>{folder.name}</h2>
                {!folder.is_favorites && (
                  <button className="button danger" onClick={handleDeleteFolder}>
                    Delete folder
                  </button>
                )}
              </div>

              {folder.videos.length === 0 && (
                <p className="video-empty">No videos saved here yet. Save some from the video library.</p>
              )}

              <div className="video-grid">
                {folder.videos.map((video) => (
                  <div key={video.id} className="video-card">
                    <button
                      className="video-thumb"
                      onClick={() => onSelectVideo(video.id)}
                      aria-label={`Play ${video.title}`}
                    >
                      {thumbnailUrl(video.url) && <img src={thumbnailUrl(video.url)} alt="" />}
                      <span className="video-duration">{formatDuration(video.duration_minutes)}</span>
                    </button>
                    <div className="video-info">
                      <button className="video-title" onClick={() => onSelectVideo(video.id)}>
                        {video.title}
                      </button>
                      <div className="video-meta">
                        <span className="video-tag">{video.topic}</span>
                        <button className="button" onClick={() => handleRemove(video.id)}>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default SavedVideosPage;

