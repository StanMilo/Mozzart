export const SkeletonLoader = ({ count = 5 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-gray-50 border border-gray-300 rounded-md p-2.5 h-[120px] skeleton"
        >
          <div className="h-full flex flex-col justify-between">
            {/* Header skeleton */}
            <div className="flex justify-between items-center pb-1.5 border-b border-gray-300">
              <div className="h-4 w-24 bg-gray-300 rounded animate-pulse"></div>
              <div className="h-6 w-16 bg-gray-300 rounded-full animate-pulse"></div>
            </div>

            {/* Content skeleton */}
            <div className="flex items-center gap-3 flex-grow">
              <div className="flex items-center justify-center w-16">
                <div className="h-4 w-12 bg-gray-300 rounded animate-pulse"></div>
              </div>
              <div className="flex-1 grid grid-cols-2 gap-x-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-4 w-24 bg-gray-300 rounded animate-pulse"></div>
                  <div className="h-6 w-8 bg-gray-300 rounded animate-pulse"></div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="h-4 w-24 bg-gray-300 rounded animate-pulse"></div>
                  <div className="h-6 w-8 bg-gray-300 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
