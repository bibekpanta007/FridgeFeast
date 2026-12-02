import axios from 'axios';

// All TheMealDB calls go through this one axios instance
const api = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1',
  timeout: 10000,
});

// The API returns { meals: null } when nothing is found,
// so we always return an empty array instead of null
export const searchByIngredient = async (ingredient) => {
  // API needs underscores for multi-word ingredients (e.g. chicken_breast)
  const formatted = ingredient.trim().toLowerCase().replace(/\s+/g, '_');
  const response = await api.get('/filter.php', { params: { i: formatted } });
  return response.data.meals || [];
};

export const searchByName = async (name) => {
  const response = await api.get('/search.php', { params: { s: name.trim() } });
  return response.data.meals || [];
};

export const getCategories = async () => {
  const response = await api.get('/categories.php');
  return response.data.categories || [];
};

export const getMealsByCategory = async (category) => {
  const response = await api.get('/filter.php', { params: { c: category } });
  return response.data.meals || [];
};

export const getMealById = async (id) => {
  const response = await api.get('/lookup.php', { params: { i: id } });
  return response.data.meals ? response.data.meals[0] : null;
};

export const getRandomMeal = async () => {
  const response = await api.get('/random.php');
  return response.data.meals ? response.data.meals[0] : null;
};