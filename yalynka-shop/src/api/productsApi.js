import axios from 'axios';

// baseURL can be overridden via REACT_APP_API_URL
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5500',
  timeout: 5000
});

export async function getProducts(filters = {}) {
  // filters: { type, minHeight, maxHeight, q }
  const params = {};
  if (filters.type) params.type = filters.type;
  if (filters.minHeight) params.minHeight = filters.minHeight;
  if (filters.maxHeight) params.maxHeight = filters.maxHeight;
  if (filters.q) params.q = filters.q;
  const resp = await api.get('/api/products', { params });
  return resp.data;
}

export async function getProductById(id) {
  const resp = await api.get(`/api/products/${id}`);
  return resp.data;
}
