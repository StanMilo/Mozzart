import { Button } from "../ui/Button";

export const NoMatchesFoundMessage = ({
  selectedLeague,
  searchTerm,
  showFavoritesOnly,
  onClearLeague,
  onClearSearch,
  onClearAll,
  onToggleFavorites,
}) => (
  <div className="text-center py-8 text-gray-500">
    <p>
      No matches found
      {showFavoritesOnly && " in favorites"}
      {selectedLeague && ` for league "${selectedLeague}"`}
      {searchTerm && ` with team "${searchTerm}"`}
    </p>
    <div className="mt-2 space-x-2">
      {showFavoritesOnly && (
        <Button variant="link" onClick={onToggleFavorites}>
          Show all matches
        </Button>
      )}
      {selectedLeague && (
        <Button variant="link" onClick={onClearLeague}>
          Clear league filter
        </Button>
      )}
      {searchTerm && (
        <Button variant="link" onClick={onClearSearch}>
          Clear search
        </Button>
      )}
      {(selectedLeague || searchTerm || showFavoritesOnly) && (
        <Button variant="link" onClick={onClearAll}>
          Clear all filters
        </Button>
      )}
    </div>
  </div>
);
