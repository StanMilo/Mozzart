import {
  extractMatchFields,
  getStatusStyle,
  formatTimeDisplay,
  formatDateDisplay,
} from "../../helpers";

export const MatchCard = ({
  match,
  isNew = false,
  isRemoved = false,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const {
    league,
    homeTeam,
    awayTeam,
    homeScore,
    awayScore,
    status,
    matchTime,
  } = extractMatchFields(match);

  // Determine animation classes based on state
  // Removed takes priority over new to avoid double animation
  const getAnimationClasses = () => {
    if (isRemoved) {
      return "animate-pulse bg-red-100 border-red-400 shadow-lg";
    }
    if (isNew) {
      return "animate-pulse bg-green-100 border-green-400 shadow-lg";
    }
    return "transition-shadow";
  };

  const animationClasses = getAnimationClasses();

  const baseClasses =
    "rounded-md p-2.5 h-[120px] flex flex-col justify-between shadow-sm";
  const bgClasses =
    isRemoved || isNew
      ? ""
      : "bg-gray-50 border border-gray-300 hover:bg-white hover:shadow-md transition-all duration-300";

  return (
    <div
      className={`${baseClasses} ${bgClasses} ${animationClasses}`}
      style={{ boxSizing: "border-box" }}
    >
      {/* League & Status Row */}
      <div className="flex justify-between items-center pb-1.5 border-b border-gray-300">
        <div className="flex items-center gap-2">
          <h3 className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
            {league}
          </h3>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite?.(match.id);
            }}
            className={`p-1 transition-colors ${
              isFavorite
                ? "text-yellow-500 hover:text-yellow-600"
                : "text-gray-400 hover:text-yellow-500"
            }`}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
          >
            <svg
              className="w-5 h-5"
              fill={isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
              />
            </svg>
          </button>
        </div>
        <span
          className={`px-3 py-0.5 rounded-full text-xs font-medium border text-center min-w-[70px] ${getStatusStyle(
            status
          )}`}
        >
          {status}
        </span>
      </div>

      {/* Teams Row - Table Layout */}
      <div className="flex items-center gap-3 flex-grow">
        {/* Time Column */}
        <div className="flex flex-col items-center justify-center w-16 gap-0.5">
          <span className="text-xs text-gray-500 leading-none">
            {formatDateDisplay(matchTime)}
          </span>
          <span className="text-sm font-semibold text-gray-700 leading-none">
            {formatTimeDisplay(status, matchTime)}
          </span>
        </div>

        {/* Teams Table */}
        <div className="flex-1 grid grid-cols-2 gap-x-4">
          {/* Home Team */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-gray-900 truncate">
              {homeTeam}
            </span>
            <span className="text-base font-bold text-gray-900 min-w-[2rem] text-center bg-gray-100 rounded px-2">
              {homeScore}
            </span>
          </div>

          {/* Away Team */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-gray-900 truncate">
              {awayTeam}
            </span>
            <span className="text-base font-bold text-gray-900 min-w-[2rem] text-center bg-gray-100 rounded px-2">
              {awayScore}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
