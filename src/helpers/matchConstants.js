export const MATCH_FIELD_MAPPINGS = {
  league: ["league", "competition", "tournament"],
  homeTeam: ["homeTeam", "home", "home_team"],
  awayTeam: ["awayTeam", "away", "away_team"],
  homeScore: ["homeScore", "home_score", "homeGoals", "home_goals"],
  awayScore: ["awayScore", "away_score", "awayGoals", "away_goals"],
  status: ["status", "matchStatus", "state"],
  matchTime: ["matchTime", "time", "minute", "period"],
  date: ["date", "matchDate"],
};

export const DEFAULT_MATCH_VALUES = {
  league: "Unknown League",
  homeTeam: "Home Team",
  awayTeam: "Away Team",
  homeScore: "-",
  awayScore: "-",
  status: "Unknown",
  matchTime: "",
  date: "",
};

export const STATUS_STYLES = {
  live: "bg-green-100 text-green-800 border-green-200",
  finished: "bg-red-100 text-red-800 border-red-200",
  upcoming: "bg-blue-100 text-blue-800 border-blue-200",
  scheduled: "bg-blue-100 text-blue-800 border-blue-200",
  postponed: "bg-yellow-100 text-yellow-800 border-yellow-200",
  cancelled: "bg-yellow-100 text-yellow-800 border-yellow-200",
  default: "bg-gray-100 text-gray-800 border-gray-200",
};
