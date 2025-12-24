import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const response = await axios.post(`${API_URL}/auth/refresh`, null, {
          headers: {
            Authorization: `Bearer ${refreshToken}`,
          },
        });

        const { access_token } = response.data;
        localStorage.setItem('token', access_token);

        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        // Logout user if refresh fails
        localStorage.removeItem('token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

const apiService = {
  // Auth
  login: async (credentials: any) => {
    const response = await api.post('/auth/login', credentials, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return response.data;
  },
  register: async (userData: any) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  // News
  getNews: async (skip = 0, limit = 50, filters?: { sentiment?: string; source?: string; tickers?: string }) => {
    let url = `/news/?skip=${skip}&limit=${limit}`;
    if (filters) {
      if (filters.sentiment) url += `&sentiment=${filters.sentiment}`;
      if (filters.source) url += `&source=${filters.source}`;
      if (filters.tickers) url += `&tickers=${filters.tickers}`;
    }
    const response = await api.get(url);
    return response.data;
  },

  // Sentiment
  getSentimentSnapshots: async () => {
    const response = await api.get('/sentiment/snapshots/daily');
    return response.data;
  },

  // RAG
  queryRAG: async (query: string) => {
    const response = await api.post('/rag/query', { query });
    return response.data;
  },

  // Watchlist
  getWatchlist: async () => {
    const response = await api.get('/watchlist/');
    return response.data;
  },
  addToWatchlist: async (symbol: string) => {
    const response = await api.post('/watchlist/', { symbol });
    return response.data;
  },
  removeFromWatchlist: async (symbol: string) => {
    const response = await api.delete(`/watchlist/${symbol}`);
    return response.data;
  },

  // Calendar
  getEconomicEvents: async (startDate?: string) => {
    let url = '/calendar/events';
    if (startDate) {
      url += `?start_date=${startDate}`;
    }
    const response = await api.get(url);
    return response.data;
  },

  // Analysis
  getDailyBrief: async () => {
    const response = await api.get('/analysis/brief');
    return response.data;
  },
  getTradeInsights: async () => {
    const response = await api.get('/analysis/trades');
    return response.data;
  },
  uploadTrades: async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/trades/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
  deleteAccount: async () => {
    const response = await api.delete('/auth/me');
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
  changePassword: async (data: any) => {
    const response = await api.post('/auth/change-password', data);
    return response.data;
  },
  // Market
  getTrendingTickers: async () => {
    const response = await api.get('/market/trending');
    return response.data;
  },

  getTopMovers: async () => {
    const response = await api.get('/market/movers');
    return response.data;
  },
};

export default apiService;
