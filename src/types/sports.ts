import { SportItemType } from '../services/favouriteStorage';

export interface TeamApiItem {
  idTeam: string;
  strTeam: string;
  strSport?: string | null;
  strLeague?: string | null;
  strCountry?: string | null;
  strStadium?: string | null;
  intFormedYear?: string | null;
  strDescriptionEN?: string | null;
  strBadge?: string | null;
  strTeamBadge?: string | null;
  strBanner?: string | null;
}

export interface LeagueApiItem {
  idLeague: string;
  strLeague: string;
  strSport?: string | null;
  strLeagueAlternate?: string | null;
  strCountry?: string | null;
  intFormedYear?: string | null;
  strDescriptionEN?: string | null;
  strBadge?: string | null;
  strLogo?: string | null;
}

export interface PlayerApiItem {
  idPlayer: string;
  strPlayer: string;
  strTeam?: string | null;
  strSport?: string | null;
  strNationality?: string | null;
  strPosition?: string | null;
  dateBorn?: string | null;
  strDescriptionEN?: string | null;
  strThumb?: string | null;
  strCutout?: string | null;
}

export interface SportItem {
  id: string;
  type: SportItemType;
  title: string;
  subtitle: string;
  description: string;
  imageUrl?: string;
  metadata: Array<{ label: string; value: string }>;
}

