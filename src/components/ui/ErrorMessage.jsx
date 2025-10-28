import { Button } from "./Button";

export const ErrorMessage = ({
  error,
  onRetry,
  isRetrying = false,
  retryCount = 0,
}) => {
  const getRetryMessage = () => {
    if (isRetrying) {
      return "Retrying...";
    }
    if (retryCount > 0) {
      return `Retry attempt ${retryCount} of 3`;
    }
    return "";
  };

  return (
    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold">API Error:</p>
          <p className="text-sm">{error}</p>
          {getRetryMessage() && (
            <p className="text-sm mt-1 font-medium">{getRetryMessage()}</p>
          )}
        </div>
        {onRetry && !isRetrying && (
          <Button variant="danger" onClick={onRetry} disabled={isRetrying}>
            Retry Now
          </Button>
        )}
        {isRetrying && (
          <div className="flex items-center">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-500"></div>
            <span className="ml-2 text-sm">Retrying...</span>
          </div>
        )}
      </div>

      <div className="mt-3 text-xs text-red-600">
        <p>The app will automatically retry failed requests.</p>
        <p>If the problem persists try again later.</p>
      </div>
    </div>
  );
};
