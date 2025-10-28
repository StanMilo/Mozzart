// API Configuration Constants
export const API_CONFIG = {
  BASE_URL: "http://172.235.235.11/api",
  USERNAME: "stygia86@gmail.com",
};

// API Endpoints
export const API_ENDPOINTS = {
  MATCHES: `${API_CONFIG.BASE_URL}/matches`,
};

// API Query Configuration
export const QUERY_CONFIG = {
  REFETCH_INTERVAL: 5000, // 5 seconds
  STALE_TIME: 30000, // 30 seconds
  CACHE_TIME: 300000, // 5 minutes
  MAX_RETRY_DELAY: 10000, // 10 seconds
  MAX_RETRY_ATTEMPTS: 3,
  REFETCH_ON_WINDOW_FOCUS: true,
  REFETCH_ON_RECONNECT: true,
  RETRY_ON_MOUNT: true,
};
