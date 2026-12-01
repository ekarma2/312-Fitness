import { API_URL, USER_ID } from './api';

async function request(path, options) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new Error('Could not reach the server. Check that it is running.');
  }

  if (response.status === 204) return null;

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

function jsonOptions(method, body) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, user_id: USER_ID }),
  };
}

export function getGoals() {
  return request(`/goals?user_id=${USER_ID}`);
}

export function createGoal(goal) {
  return request('/goals', jsonOptions('POST', goal));
}

export function updateGoal(id, goal) {
  return request(`/goals/${id}`, jsonOptions('PUT', goal));
}

export function deleteGoal(id) {
  return request(`/goals/${id}?user_id=${USER_ID}`, { method: 'DELETE' });
}

export function logProgress(id, amount) {
  return request(`/goals/${id}/progress`, jsonOptions('POST', { amount }));
}
