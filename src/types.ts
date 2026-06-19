export type GameType = 'CS2' | 'Dota2' | 'FIFA' | 'Other';

export type TournamentStatus = 'open' | 'upcoming' | 'ongoing' | 'completed';

export interface Tournament {
  id: string;
  title: string;
  game: GameType;
  date: string;
  time: string;
  prizePool: string;
  status: TournamentStatus;
  maxTeams: number;
  registeredTeams: string[];
  format: string;
  entryFee: string;
  rules: string;
  discordLink: string;
}

export interface SocialLink {
  name: string;
  platform: 'telegram' | 'twitch' | 'youtube' | 'discord';
  url: string;
  handle: string;
  description: string;
  color: string;
  accentColor: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'оновлення' | 'івент' | 'новини' | 'гайд';
  date: string;
  image: string;
  summary: string;
  content: string;
  steamUrl?: string;
}

export interface Clan {
  id: string;
  name: string;
  membersCount: number;
  rating: number;
  tag: string;
  logo: string;
  leader: string;
  description?: string;
}

export interface PlayerRanking {
  rank: number;
  username: string;
  xp: number;
  avatarUrl: string;
  isCurrentUser?: boolean;
}

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  sizes: string[];
  description: string;
}

export interface UserProfilePreferences {
  favoriteGames: GameType[];
  platforms: string[]; // e.g. PC, Console, Mobile
  preferredRole: string; // e.g. Sniper, Hard-support, Attacker
  bio: string;
  steamNick?: string;
  discordNick?: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  xp: number;
  level: number;
  spins: number;
  avatarUrl: string;
  preferences: UserProfilePreferences;
  registeredTournaments: string[]; // list of tournament ids registered or matched
  winsCount: number;
  matchesPlayed: number;
}

