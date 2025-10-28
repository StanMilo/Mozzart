import { extractMatchFields } from "./matchFieldExtractor";

export const normalizeMatches = (matches) => {
  if (Array.isArray(matches)) return matches;
  if (matches?.matches && Array.isArray(matches.matches))
    return matches.matches;
  return [];
};

export const getUniqueLeagues = (allMatches) => {
  const leagues = new Set();
  allMatches.forEach((match) => {
    const { league } = extractMatchFields(match);
    if (league?.trim()) leagues.add(league);
  });
  return Array.from(leagues).sort();
};

export const filterMatches = (matches, selectedLeague, searchTerm) => {
  return matches.filter((match) => {
    const { league, homeTeam, awayTeam } = extractMatchFields(match);
    const leagueMatch = !selectedLeague || league === selectedLeague;
    const searchMatch =
      !searchTerm ||
      homeTeam.toLowerCase().includes(searchTerm.toLowerCase()) ||
      awayTeam.toLowerCase().includes(searchTerm.toLowerCase());
    return leagueMatch && searchMatch;
  });
};

export const sortMatchesAlphabetically = (matches) => {
  return [...matches].sort((a, b) => {
    const homeA = a.homeTeam?.toLowerCase() || "";
    const homeB = b.homeTeam?.toLowerCase() || "";
    return homeA.localeCompare(homeB);
  });
};

export const sortMatchesByScore = (matches) => {
  return [...matches].sort((a, b) => {
    //  sort by sport to group them
    const sportA = a.sport || "";
    const sportB = b.sport || "";
    const sportCompare = sportA.localeCompare(sportB);

    if (sportCompare !== 0) {
      return sportCompare;
    }

    // same sport, compare by total score (descending)
    const totalScoreA = (a.homeScore || 0) + (a.awayScore || 0);
    const totalScoreB = (b.homeScore || 0) + (b.awayScore || 0);

    return totalScoreB - totalScoreA;
  });
};

export const sortMatchesByTime = (matches) => {
  return [...matches].sort((a, b) => {
    // LIVE matches - they should appear first
    if (a.status === "live" && b.status !== "live") return -1;
    if (a.status !== "live" && b.status === "live") return 1;

    const timeA = new Date(a.matchTime || 0).getTime();
    const timeB = new Date(b.matchTime || 0).getTime();

    // Finished matches, sort by most recent first (descending)
    if (a.status === "finished" && b.status === "finished") {
      return timeB - timeA;
    }

    // When comparing different statuses, prioritize: live > upcoming > finished
    if (a.status === "finished" && b.status !== "finished") return 1;
    if (a.status !== "finished" && b.status === "finished") return -1;

    // For upcoming/scheduled matches, sort by earliest first (ascending)
    return timeA - timeB;
  });
};
