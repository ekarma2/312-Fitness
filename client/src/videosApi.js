import { USER_ID } from './api';
import { request, jsonOptions } from './request';

export function getVideos({ q = '', topic = '' } = {}) 
{
  const params = new URLSearchParams();
  if (q.trim()) params.set('q', q.trim());
  if (topic) params.set('topic', topic);
  const query = params.toString();
  return request(`/videos${query ? `?${query}` : ''}`);
}

export function getVideo(id) 
{
  return request(`/videos/${id}`);
}

export function getFolders() 
{
  return request(`/folders?user_id=${USER_ID}`);
}

export function getFolderVideos(folderId) {
  return request(`/folders/${folderId}/videos?user_id=${USER_ID}`);
}

export function createFolder(name) {
  return request('/folders', jsonOptions('POST', { name }));
}

export function deleteFolder(folderId) {
  return request(`/folders/${folderId}?user_id=${USER_ID}`, { method: 'DELETE' });
}

export function saveToFolder(folderId, videoId) {
  return request(`/folders/${folderId}/videos`, jsonOptions('POST', { video_id: videoId }));
}

export function removeFromFolder(folderId, videoId) {
  return request(`/folders/${folderId}/videos/${videoId}?user_id=${USER_ID}`, { method: 'DELETE' });
}
