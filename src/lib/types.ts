// lib/types.ts
export type Sport = 'Fútbol' | 'Baloncesto' | 'Tenis' | 'Béisbol' | 'Hockey' | 'Fútbol Am.' | 'Voleibol' | 'Balonmano' | 'Rugby';

export type Match = {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  status: 'live' | 'finished' | 'scheduled';
  time?: string; // '90' o '45+2'
  league: string;
  sport: Sport;
};

export type News = {
  id: string;
  title: string;
  sport: Sport;
  image?: string;
};

export type CategoryStat = {
  name: string;
  value: number;
};