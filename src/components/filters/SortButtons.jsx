import { Button } from "../ui/Button";

export const SortButtons = ({ sortType, onSortChange }) => {
  return (
    <div className="flex justify-center gap-2">
      <Button
        variant={sortType === "time" ? "primary" : "secondary"}
        onClick={() => onSortChange(sortType === "time" ? null : "time")}
      >
        {sortType === "time" ? "Sort by Time" : "Sort by Time"}
      </Button>
      <Button
        variant={sortType === "alphabetical" ? "primary" : "secondary"}
        onClick={() =>
          onSortChange(sortType === "alphabetical" ? null : "alphabetical")
        }
      >
        {sortType === "alphabetical" ? "Sort A-Z" : "Sort A-Z"}
      </Button>
      <Button
        variant={sortType === "score" ? "primary" : "secondary"}
        onClick={() => onSortChange(sortType === "score" ? null : "score")}
      >
        {sortType === "score" ? "Sort by Score" : "Sort by Score"}
      </Button>
    </div>
  );
};
