import axios from 'axios';

// Base URL comes from .env.local — set VITE_API_BASE_URL after sam deploy
const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});
