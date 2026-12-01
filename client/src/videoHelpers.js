// Pulls the video id out of youtu.be, watch?v= and /embed/ links
export function getYouTubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1) || null;
    if (u.pathname === '/watch') return u.searchParams.get('v');
    if (u.pathname.startsWith('/embed/')) return u.pathname.split('/')[2] || null;
    return null;
  } catch {
    return null;
  }
}

export function toEmbedUrl(url) {
  const id = getYouTubeId(url);
  return id ? `https://www.youtube.com/embed/${id}` : null;
}

export function thumbnailUrl(url) {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}

// 20 -> "20:00"
export function formatDuration(minutes) {
  return `${minutes}:00`;
}
