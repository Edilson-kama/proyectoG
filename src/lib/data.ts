//lib/data.ts
import { Match, News, CategoryStat } from './types';

export const sports: Sport = ['Fútbol', 'Baloncesto', 'Tenis', 'Béisbol', 'Hockey', 'Fútbol Am.', 'Voleibol', 'Balonmano', 'Rugby'];

export const news: News[] = [
  { id: '1', title: 'Messi anota doblete en la final', sport: 'Fútbol' },
  { id: '2', title: 'LeBron James cerca del récord', sport: 'Baloncesto' },
  { id: '3', title: 'Alcaraz avanza a semifinales', sport: 'Tenis' },
  { id: '4', title: 'Cuba gana en Béisbol', sport: 'Béisbol' },
  { id: '5', title: 'Partido clave en Hockey', sport: 'Hockey' },
];

export const featuredMatch: Match = {
  id: 'f1',
  homeTeam: 'Costa de Marfil',
  awayTeam: 'Noruega',
  homeScore: 1,
  awayScore: 2,
  status: 'live',
  time: '90\'',
  league: 'Internacional',
  sport: 'Fútbol',
};

export const matches: Match[] = [
  featuredMatch,
  {
    id: 'm1',
    homeTeam: 'Argentina',
    awayTeam: 'Francia',
    homeScore: 2,
    awayScore: 2,
    status: 'finished',
    time: 'FT',
    league: 'Mundial',
    sport: 'Fútbol',
  },
  {
    id: 'm2',
    homeTeam: 'México',
    awayTeam: 'Ecuador',
    homeScore: 0,
    awayScore: 1,
    status: 'scheduled',
    time: '20:00',
    league: 'Internacional',
    sport: 'Fútbol',
  },
  // Más partidos de otros deportes...
];

export const popularLeagues = ['Mundial', 'Internacional', 'Liga Española', 'Premier League'];

export const categoryStats: CategoryStat[] = [
  { name: 'Goles', value: 6 },
  { name: 'Partidos destacados', value: 4 },
];