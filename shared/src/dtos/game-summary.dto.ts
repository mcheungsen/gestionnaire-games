import type { GameDto } from './game.dto.js';

export type GameSummaryDto = Pick<
  GameDto,
  'id' | 'title' | 'status' | 'progression' | 'platform' | 'rating'
>;