export const EmptyStateMessage = ({ message, className = "" }) => (
  <div className={`text-center py-8 text-gray-500 ${className}`}>
    <p>{message}</p>
  </div>
);
