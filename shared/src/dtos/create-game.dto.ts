import type { GameDto } from './game.dto.js';

export type CreateGameDto = Omit<
  GameDto,
  'id' | 'createdAt' | 'updatedAt' | 'platform' | 'genres'
> & {
  platformId: number;
  genreIds: number[];
};