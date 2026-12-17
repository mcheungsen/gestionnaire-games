import type { Genre } from '../../games/entities/genre.entity.js';

export const genres: Pick<Genre, 'name'>[] = [
  { name: 'Action' },
  { name: 'Aventure' },
  { name: 'RPG' },
  { name: 'Simulation' },
  { name: 'Stratégie' },
  { name: 'Puzzle' },
  { name: 'Gestion' },
  { name: 'Plateforme' },
];