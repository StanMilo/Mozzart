import { Button } from "../ui/Button";

export const NoMatchesFoundMessage = ({
  selectedLeague,
  searchTerm,
  onClearLeague,
  onClearSearch,
  onClearAll,
}) => (
  <div className="text-center py-8 text-gray-500">
    <p>
      No matches found
      {selectedLeague && ` for league "${selectedLeague}"`}
      {searchTerm && ` with team "${searchTerm}"`}
    </p>
    <div className="mt-2 space-x-2">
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
      {(selectedLeague || searchTerm) && (
        <Button variant="link" onClick={onClearAll}>
          Clear all filters
        </Button>
      )}
    </div>
  </div>
);
