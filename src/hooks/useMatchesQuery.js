import { useQuery } from "@tanstack/react-query";
import { API_CONFIG, API_ENDPOINTS, QUERY_CONFIG } from "../constants/api";

let cachedData = null;

const fetchMatches = async ({ signal }) => {
  const response = await fetch(API_ENDPOINTS.MATCHES, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      username: API_CONFIG.USERNAME,
    },
    signal,
  });

  if (!response.ok) {
    const errorMessage = `HTTP error! status: ${response.status}`;

    // If we have cached data, return it instead of throwing
    if (cachedData) {
      return cachedData;
    }

    throw new Error(errorMessage);
  }

  const data = await response.json();

  const matches = Array.isArray(data) ? data : data?.matches || [];

  if (matches.length === 0 && cachedData) {
    return cachedData;
  }

  if (matches.length > 0) {
    cachedData = data;
  }

  return data;
};

export const useMatchesQuery = (options = {}) => {
  const {
    refetchInterval = QUERY_CONFIG.REFETCH_INTERVAL,
    enabled = true,
    onSuccess,
    onError,
  } = options;

  const getPlaceholderData = (previousData) => cachedData || previousData;

  return useQuery({
    queryKey: ["matches"],
    queryFn: fetchMatches,
    refetchInterval,
    enabled,
    onSuccess,
    onError,

    placeholderData: getPlaceholderData,

    retry: (failureCount, error) => {
      if (error.message.includes("4")) {
        return false;
      }
      return failureCount < QUERY_CONFIG.MAX_RETRY_ATTEMPTS;
    },

    retryDelay: (attemptIndex) =>
      Math.min(1000 * Math.pow(2, attemptIndex), QUERY_CONFIG.MAX_RETRY_DELAY),

    staleTime: QUERY_CONFIG.STALE_TIME,

    cacheTime: QUERY_CONFIG.CACHE_TIME,

    refetchOnWindowFocus: QUERY_CONFIG.REFETCH_ON_WINDOW_FOCUS,

    refetchOnReconnect: QUERY_CONFIG.REFETCH_ON_RECONNECT,

    retryOnMount: QUERY_CONFIG.RETRY_ON_MOUNT,
  });
};
