import { TeamSearch } from "./TeamSearch";
import { LeagueFilter } from "./LeagueFilter";

export const MatchesFilters = ({
  searchTerm,
  onSearchChange,
  leagues,
  selectedLeague,
  onLeagueChange,
}) => (
  <>
    {/* Team Search */}
    <TeamSearch searchTerm={searchTerm} onSearchChange={onSearchChange} />

    {/* League Filter */}
    <LeagueFilter
      leagues={leagues}
      selectedLeague={selectedLeague}
      onLeagueChange={onLeagueChange}
    />
  </>
);
