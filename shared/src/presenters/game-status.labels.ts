import { GameStatus } from '../enums/game-status.enum.js';

export const GAME_STATUS_LABELS: Record<GameStatus, string> = {
  [GameStatus.BACKLOG]: 'À commencer',
  [GameStatus.PLAYING]: 'En cours',
  [GameStatus.FINISHED]: 'Terminé',
  [GameStatus.COMPLETED]: 'Complété à 100 %',
  [GameStatus.ABANDONED]: 'Abandonné',
};