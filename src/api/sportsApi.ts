import { baseApi } from './baseApi';
import { LeagueApiItem, PlayerApiItem, SportItem, TeamApiItem } from '../types/sports';

function mapTeamToSportItem(team: TeamApiItem): SportItem {
  return {
    id: team.idTeam,
    type: 'team',
    title: team.strTeam || 'Unknown Team',
    subtitle: [team.strSport, team.strLeague].filter(Boolean).join(' • ') || 'Sports Team',
    description: team.strDescriptionEN?.trim() || 'No description available for this team.',
    imageUrl: team.strBadge || team.strTeamBadge || undefined,
    metadata: [
      ...(team.strCountry ? [{ label: 'Country', value: team.strCountry }] : []),
      ...(team.strStadium ? [{ label: 'Stadium', value: team.strStadium }] : []),
      ...(team.intFormedYear ? [{ label: 'Founded', value: team.intFormedYear }] : []),
      ...(team.strLeague ? [{ label: 'League', value: team.strLeague }] : []),
    ],
  };
}

function mapLeagueToSportItem(league: LeagueApiItem): SportItem {
  return {
    id: league.idLeague,
    type: 'league',
    title: league.strLeague || 'Unknown League',
    subtitle: [league.strSport, league.strCountry].filter(Boolean).join(' • ') || 'Sports League',
    description:
      league.strDescriptionEN?.trim() ||
      league.strLeagueAlternate?.trim() ||
      'No description available for this league.',
    imageUrl: league.strBadge || league.strLogo || undefined,
    metadata: [
      ...(league.strSport ? [{ label: 'Sport', value: league.strSport }] : []),
      ...(league.strCountry ? [{ label: 'Country', value: league.strCountry }] : []),
      ...(league.intFormedYear ? [{ label: 'Founded', value: league.intFormedYear }] : []),
      ...(league.strLeagueAlternate
        ? [{ label: 'Alternate Name', value: league.strLeagueAlternate }]
        : []),
    ],
  };
}

function mapPlayerToSportItem(player: PlayerApiItem): SportItem {
  return {
    id: player.idPlayer,
    type: 'player',
    title: player.strPlayer || 'Unknown Player',
    subtitle:
      [player.strPosition, player.strTeam].filter(Boolean).join(' • ') ||
      player.strSport ||
      'Athlete',
    description: player.strDescriptionEN?.trim() || 'No biography available for this player.',
    imageUrl: player.strThumb || player.strCutout || undefined,
    metadata: [
      ...(player.strNationality ? [{ label: 'Nationality', value: player.strNationality }] : []),
      ...(player.strTeam ? [{ label: 'Team', value: player.strTeam }] : []),
      ...(player.strPosition ? [{ label: 'Position', value: player.strPosition }] : []),
      ...(player.dateBorn ? [{ label: 'Born', value: player.dateBorn }] : []),
    ],
  };
}

export const sportsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    searchTeams: builder.query<SportItem[], string>({
      query: (query) => `searchteams.php?t=${encodeURIComponent(query || 'Arsenal')}`,
      transformResponse: (response: { teams: TeamApiItem[] | null }) =>
        (response.teams ?? []).map(mapTeamToSportItem),
    }),
    getAllLeagues: builder.query<SportItem[], string>({
      query: () => 'all_leagues.php',
      transformResponse: (response: { leagues: LeagueApiItem[] | null }, _meta, arg) => {
        const all = (response.leagues ?? []).map(mapLeagueToSportItem);
        const term = arg.trim().toLowerCase();
        const filtered = term
          ? all.filter(
              (item) =>
                item.title.toLowerCase().includes(term) ||
                item.subtitle.toLowerCase().includes(term)
            )
          : all;
        return filtered.slice(0, 30);
      },
    }),
    searchPlayers: builder.query<SportItem[], string>({
      query: (query) => `searchplayers.php?p=${encodeURIComponent(query || 'Messi')}`,
      transformResponse: (response: { player: PlayerApiItem[] | null }) =>
        (response.player ?? []).map(mapPlayerToSportItem),
    }),
    getTeamById: builder.query<SportItem | null, string>({
      query: (id) => `lookupteam.php?id=${encodeURIComponent(id)}`,
      transformResponse: (response: { teams: TeamApiItem[] | null }) =>
        response.teams?.[0] ? mapTeamToSportItem(response.teams[0]) : null,
    }),
    getLeagueById: builder.query<SportItem | null, string>({
      query: (id) => `lookupleague.php?id=${encodeURIComponent(id)}`,
      transformResponse: (response: { leagues: LeagueApiItem[] | null }) =>
        response.leagues?.[0] ? mapLeagueToSportItem(response.leagues[0]) : null,
    }),
    getPlayerById: builder.query<SportItem | null, string>({
      query: (id) => `lookupplayer.php?id=${encodeURIComponent(id)}`,
      transformResponse: (response: { players: PlayerApiItem[] | null }) =>
        response.players?.[0] ? mapPlayerToSportItem(response.players[0]) : null,
    }),
  }),
});

export const {
  useSearchTeamsQuery,
  useGetAllLeaguesQuery,
  useSearchPlayersQuery,
  useGetTeamByIdQuery,
  useGetLeagueByIdQuery,
  useGetPlayerByIdQuery,
} = sportsApi;

