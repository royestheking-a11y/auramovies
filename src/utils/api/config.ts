// API Configuration for MongoDB Backend
// In development: use relative path which Vite proxies to localhost:3001
// In production (Vercel): use relative path which goes to same domain
export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

