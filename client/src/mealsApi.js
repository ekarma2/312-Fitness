import { USER_ID } from './api';
import { request, jsonOptions } from './request';

export function getMeals() {
  return request(`/meal-logs?user_id=${USER_ID}`);
}

export function createMeal(meal) {
  return request('/meal-logs', jsonOptions('POST', meal));
}

export function updateMeal(id, meal) {
  return request(`/meal-logs/${id}`, jsonOptions('PUT', meal));
}

export function deleteMeal(id) {
  return request(`/meal-logs/${id}?user_id=${USER_ID}`, { method: 'DELETE' });
}
