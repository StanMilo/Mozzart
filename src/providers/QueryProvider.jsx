import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { QUERY_CONFIG } from "../constants/api";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchInterval: QUERY_CONFIG.REFETCH_INTERVAL,
      refetchIntervalInBackground: true,
      staleTime: QUERY_CONFIG.STALE_TIME,
      retry: QUERY_CONFIG.MAX_RETRY_ATTEMPTS,
    },
  },
});

export const QueryProvider = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
};
