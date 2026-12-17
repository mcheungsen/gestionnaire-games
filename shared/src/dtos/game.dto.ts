import type { GameStatus } from '../enums/game-status.enum.js';
import type { GenreDto } from './genre.dto.js';
import type { PlatformDto } from './platform.dto.js';

export interface GameDto {
  id: number;
  title: string;
  description: string | null;
  status: GameStatus;
  progression: number;
  rating: number | null;
  playtime: number;
  platform: PlatformDto;
  genres: GenreDto[];
  createdAt: string;
  updatedAt: string;
}