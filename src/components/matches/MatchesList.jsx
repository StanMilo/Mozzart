import { useState, useMemo } from "react";
import { VirtualizedMatchesList } from "./VirtualizedMatchesList";
import { useNewMatchDetection } from "../../hooks/useNewMatchDetection";
import { useFavorites } from "../../hooks/useFavorites";
import {
  normalizeMatches,
  getUniqueLeagues,
  filterMatches,
  sortMatchesAlphabetically,
  sortMatchesByTime,
  sortMatchesByScore,
} from "../../helpers";
import { MatchesHeader } from "./MatchesHeader";
import { EmptyStateMessage } from "../ui/EmptyStateMessage";
import { NoMatchesFoundMessage } from "./NoMatchesFoundMessage";
import { MatchesFilters } from "../filters/MatchesFilters";
import { FavoritesButton } from "../filters/FavoritesButton";
import { SortButtons } from "../filters/SortButtons";

export const MatchesList = ({ matches }) => {
  const [selectedLeague, setSelectedLeague] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortType, setSortType] = useState("time");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  const { favorites, toggleFavorite } = useFavorites();

  const matchesArray = useMemo(() => normalizeMatches(matches), [matches]);

  // Filter matches based on selected league/search BEFORE detection
  const filteredForDetection = useMemo(() => {
    let filtered = filterMatches(matchesArray, selectedLeague, searchTerm);
    if (showFavoritesOnly) {
      filtered = filtered.filter((match) => favorites.includes(match.id));
    }
    return filtered;
  }, [matchesArray, selectedLeague, searchTerm, showFavoritesOnly, favorites]);

  // Run detection ONLY on filtered matches, reset when filters change
  const resetKey = `${selectedLeague}|${searchTerm}|${
    showFavoritesOnly ? "fav" : "all"
  }`;
  const { isNewMatch, removedMatches, isRemovedMatch } = useNewMatchDetection(
    filteredForDetection,
    resetKey
  );

  const allMatches = useMemo(() => {
    const combined = [...filteredForDetection, ...removedMatches];
    // Remove duplicates based on match ID
    const seen = new Set();
    return combined.filter((match) => {
      if (seen.has(match.id)) {
        return false;
      }
      seen.add(match.id);
      return true;
    });
  }, [filteredForDetection, removedMatches]);

  const uniqueLeagues = useMemo(
    () => getUniqueLeagues(allMatches),
    [allMatches]
  );

  const {
    filteredMatches: filteredMatchesList,
    filteredIsNewMatch,
    filteredIsRemovedMatch,
  } = useMemo(() => {
    // allMatches is already filtered, just need to sort
    let filtered = allMatches;

    let sortedFiltered = filtered;
    if (sortType === "alphabetical") {
      sortedFiltered = sortMatchesAlphabetically(filtered);
    } else if (sortType === "time") {
      sortedFiltered = sortMatchesByTime(filtered);
    } else if (sortType === "score") {
      sortedFiltered = sortMatchesByScore(filtered);
    }

    // Animation states already match filtered view, just map them
    const visibleMatchIds = new Set(sortedFiltered.map((m) => m.id));

    const filteredIsNewMatch = {};
    const filteredIsRemovedMatch = {};

    Object.keys(isNewMatch || {}).forEach((id) => {
      if (visibleMatchIds.has(id)) {
        filteredIsNewMatch[id] = true;
      }
    });

    Object.keys(isRemovedMatch || {}).forEach((id) => {
      if (visibleMatchIds.has(id)) {
        filteredIsRemovedMatch[id] = true;
      }
    });

    return {
      filteredMatches: sortedFiltered,
      filteredIsNewMatch,
      filteredIsRemovedMatch,
    };
  }, [allMatches, sortType, isNewMatch, isRemovedMatch]);

  const filteredMatchesCount = useMemo(
    () => filterMatches(matchesArray, selectedLeague, searchTerm).length,
    [matchesArray, selectedLeague, searchTerm]
  );

  const handleClearLeague = () => setSelectedLeague("");
  const handleClearSearch = () => setSearchTerm("");
  const handleClearAll = () => {
    setSelectedLeague("");
    setSearchTerm("");
    setShowFavoritesOnly(false);
  };

  if (!matches) {
    return <EmptyStateMessage message="Waiting for data..." />;
  }

  return (
    <div className="space-y-4">
      <MatchesHeader count={filteredMatchesCount} />

      {/* Show warning if using cached data */}
      {matchesArray.length === 0 && removedMatches.length > 0 && (
        <div className="text-center py-4 text-orange-600 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-sm">
            Warning: Temporarily showing previous matches
          </p>
        </div>
      )}

      {/* Filters */}
      <MatchesFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        leagues={uniqueLeagues}
        selectedLeague={selectedLeague}
        onLeagueChange={setSelectedLeague}
      />

      {/* Favorites Toggle & Sort Buttons */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-center">
          <FavoritesButton
            showFavoritesOnly={showFavoritesOnly}
            favoriteCount={favorites.length}
            onToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
          />
        </div>
        <SortButtons sortType={sortType} onSortChange={setSortType} />
      </div>

      {/* Virtualized list */}
      <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
        <VirtualizedMatchesList
          filteredMatches={filteredMatchesList}
          filteredIsNewMatch={filteredIsNewMatch}
          filteredIsRemovedMatch={filteredIsRemovedMatch}
          itemHeight={135}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      </div>

      {/* No matches message */}
      {filteredMatchesList.length === 0 && (
        <NoMatchesFoundMessage
          selectedLeague={selectedLeague}
          searchTerm={searchTerm}
          showFavoritesOnly={showFavoritesOnly}
          onClearLeague={handleClearLeague}
          onClearSearch={handleClearSearch}
          onClearAll={handleClearAll}
          onToggleFavorites={() => setShowFavoritesOnly(false)}
        />
      )}
    </div>
  );
};
