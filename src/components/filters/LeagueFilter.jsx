import { Button } from "../ui/Button";

export const LeagueFilter = ({ leagues, selectedLeague, onLeagueChange }) => {
  if (!leagues || leagues.length === 0) return null;

  return (
    <div className="mb-4">
      <div className="flex items-center space-x-2 mb-2">
        <span className="text-sm font-medium text-gray-700">
          Filter by League:
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {/* All Leagues Button */}
        <Button
          size="sm"
          variant={selectedLeague === "" ? "primary" : "secondary"}
          onClick={() => onLeagueChange("")}
          className="rounded-full"
        >
          All ({leagues.length})
        </Button>

        {/* Individual League Buttons */}
        {leagues.map((league) => (
          <Button
            key={league}
            size="sm"
            variant={selectedLeague === league ? "primary" : "secondary"}
            onClick={() => onLeagueChange(league)}
            className="rounded-full"
          >
            {league}
          </Button>
        ))}
      </div>
    </div>
  );
};
