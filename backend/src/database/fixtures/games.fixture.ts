import type { Game } from '../../games/entities/game.entity.js';
import { GameStatus } from '../../games/enums/game-status.enum.js';

type GameFixture = Omit<
  Game,
  'id' | 'createdAt' | 'updatedAt' | 'platform' | 'genres'
> & {
  platform: string;
  genres: string[];
};

export const games: GameFixture[] = [
  {
    title: 'Anno 1800',
    description: 'Jeu de gestion et de stratégie industrielle.',
    status: GameStatus.PLAYING,
    progression: 65,
    rating: 9,
    playtime: 7200,
    platform: 'PC',
    genres: ['Gestion', 'Stratégie', 'Simulation'],
  },
  {
    title: 'Genshin Impact',
    description: 'RPG en monde ouvert.',
    status: GameStatus.PLAYING,
    progression: 80,
    rating: 8,
    playtime: 15000,
    platform: 'PC',
    genres: ['RPG', 'Action', 'Aventure'],
  },
  {
    title: 'Linkito',
    description: 'Jeu de réflexion autour de circuits logiques.',
    status: GameStatus.COMPLETED,
    progression: 100,
    rating: 9,
    playtime: 1200,
    platform: 'PC',
    genres: ['Puzzle'],
  },
  {
    title: 'Hollow Knight',
    description: null,
    status: GameStatus.BACKLOG,
    progression: 0,
    rating: null,
    playtime: 0,
    platform: 'Nintendo Switch',
    genres: ['Action', 'Aventure', 'Plateforme'],
  },
];