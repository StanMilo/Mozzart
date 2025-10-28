import { MATCH_FIELD_MAPPINGS, DEFAULT_MATCH_VALUES } from "./matchConstants";

/**
 * Extract field value from match object
 * @param {Object} match - The match object
 * @param {string} fieldName - The field name to extract
 * @returns {string|number} The extracted value or default
 */
export const extractMatchField = (match, fieldName) => {
  const fieldKeys = MATCH_FIELD_MAPPINGS[fieldName];
  const defaultValue = DEFAULT_MATCH_VALUES[fieldName];

  if (!fieldKeys) {
    return defaultValue;
  }

  for (const key of fieldKeys) {
    if (match[key] !== undefined && match[key] !== null && match[key] !== "") {
      return match[key];
    }
  }

  return defaultValue;
};

export const extractMatchFields = (match) => {
  return {
    league: extractMatchField(match, "league"),
    homeTeam: extractMatchField(match, "homeTeam"),
    awayTeam: extractMatchField(match, "awayTeam"),
    homeScore: extractMatchField(match, "homeScore"),
    awayScore: extractMatchField(match, "awayScore"),
    status: extractMatchField(match, "status"),
    matchTime: extractMatchField(match, "matchTime"),
    date: extractMatchField(match, "date"),
  };
};
