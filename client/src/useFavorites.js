import { useState, useEffect } from 'react';
import { getFolders, getFolderVideos, saveToFolder, removeFromFolder } from './videosApi';

export default function useFavorites() {
  const [folderId, setFolderId] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState(new Set());
  const [error, setError] = useState('');

  useEffect(() => 
    {
    async function load() 
    {
      try {
        const folders = await getFolders();
        const favorites = folders.find((f) => f.is_favorites);
        const contents = await getFolderVideos(favorites.id);
        setFolderId(favorites.id);
        setFavoriteIds(new Set(contents.videos.map((v) => v.id)));
      } catch (err) {
        setError(err.message);
      }
    }
    load();
  }, []);

  async function toggleFavorite(videoId) {
    if (folderId === null) return;
    const isFavorite = favoriteIds.has(videoId);

    try {
      if (isFavorite) await removeFromFolder(folderId, videoId);
      else await saveToFolder(folderId, videoId);

      setFavoriteIds((previous) => {
        const next = new Set(previous);
        if (isFavorite) next.delete(videoId);
        else next.add(videoId);
        return next;
      });
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return { favoriteIds, toggleFavorite, error };
}
