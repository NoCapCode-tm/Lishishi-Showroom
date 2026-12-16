const DEFAULT_API_URL = 'https://lishishi-showroom-ss.onrender.com';

const rawApiUrl = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).trim();

export const API_URL = rawApiUrl.replace(/\/+$/, '');
