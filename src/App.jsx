import { useMatchesQuery } from "./hooks/useMatchesQuery";
import { LoadingSpinner } from "./components/ui/LoadingSpinner";
import { ErrorMessage } from "./components/ui/ErrorMessage";
import { MatchesList } from "./components/matches/MatchesList";
import { SkeletonLoader } from "./components/ui/SkeletonLoader";
import "./App.css";

function App() {
  const {
    data: matches,
    isLoading: loading,
    error,
    refetch,
    isFetching,
    failureCount,
  } = useMatchesQuery({
    onError: (error) => {
      console.error(" Error fetching data:", error);
    },
  });

  return (
    <>
      <div className="container mx-auto p-8">
        <h1 className="text-3xl font-bold text-center mb-8">Mozzart Matches</h1>

        <div className="max-w-4xl mx-auto">
          {/* Show skeleton loader on first load */}
          {loading && !matches && (
            <>
              <div className="space-y-4 mb-4">
                {/* Skeleton for header */}
                <div className="flex items-center mb-4">
                  <div className="h-8 w-32 bg-gray-200 rounded skeleton"></div>
                </div>

                {/* Skeleton for filters */}
                <div className="h-10 w-full bg-gray-200 rounded skeleton"></div>
              </div>
              <SkeletonLoader count={5} />
            </>
          )}

          {/* Show error message */}
          {error && (
            <ErrorMessage
              error={error.message}
              onRetry={refetch}
              isRetrying={isFetching && !!error}
              retryCount={failureCount}
            />
          )}

          {/* Show matches when loaded */}
          {matches && (
            <>
              {isFetching && !loading && (
                <div className="fixed top-4 right-4 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm z-50 flex items-center space-x-2">
                  <span>Refreshing data...</span>
                </div>
              )}
              <MatchesList matches={matches} />
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
