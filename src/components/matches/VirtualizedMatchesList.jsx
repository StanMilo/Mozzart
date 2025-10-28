import { useMemo } from "react";
import { List } from "react-window";
import { MatchCard } from "./MatchCard";

function RowComponent({
  index,
  style,
  filteredMatches,
  filteredIsNewMatch,
  filteredIsRemovedMatch,
  favorites,
  onToggleFavorite,
}) {
  const match = filteredMatches[index];

  if (!match) return null;

  // Ensure animation objects exist
  const animationIsNew =
    (filteredIsNewMatch && filteredIsNewMatch[match.id]) || false;
  const animationIsRemoved =
    (filteredIsRemovedMatch && filteredIsRemovedMatch[match.id]) || false;

  const uniqueKey = animationIsRemoved
    ? `removed_${match.id}_${index}`
    : match.id || index;

  const isNew = animationIsNew;
  const isRemoved = animationIsRemoved;

  return (
    <div
      style={{
        ...style,
        padding: "0 0.75rem 0.75rem 0.75rem",
        marginBottom: "0.75rem",
        overflow: "hidden",
      }}
    >
      <MatchCard
        key={uniqueKey}
        match={match}
        index={index}
        isNew={isNew}
        isRemoved={isRemoved}
        isFavorite={favorites?.includes(match.id)}
        onToggleFavorite={onToggleFavorite}
      />
    </div>
  );
}

export const VirtualizedMatchesList = ({
  filteredMatches,
  filteredIsNewMatch,
  filteredIsRemovedMatch,
  itemHeight = 120,
  favorites = [],
  onToggleFavorite,
}) => {
  const containerHeight = useMemo(() => {
    return Math.min(window.innerHeight * 0.7, 600);
  }, []);

  if (filteredMatches.length === 0) return null;

  return (
    <div className="virtualized-list-container">
      <List
        rowComponent={RowComponent}
        rowCount={filteredMatches.length}
        rowHeight={itemHeight}
        rowProps={{
          filteredMatches,
          filteredIsNewMatch,
          filteredIsRemovedMatch,
          favorites,
          onToggleFavorite,
        }}
        className="virtualized-list"
        style={{ height: containerHeight }}
      />
    </div>
  );
};
