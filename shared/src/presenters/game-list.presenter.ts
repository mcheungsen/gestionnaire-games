import type { GameSummaryDto } from '../dtos/game-summary.dto.js';
import type { GameStatus } from '../enums/game-status.enum.js';
import { GAME_STATUS_LABELS } from './game-status.labels.js';

export class GameListPresenter {
  readonly id: number;
  readonly title: string;
  readonly status: GameStatus;
  readonly statusLabel: string;
  readonly progression: number;
  readonly progressionLabel: string;
  readonly platform: string;
  readonly ratingLabel: string;

  constructor(game: GameSummaryDto) {
    this.id = game.id;
    this.title = game.title;
    this.status = game.status;
    this.statusLabel = GAME_STATUS_LABELS[game.status];
    this.progression = game.progression;
    this.progressionLabel = `${game.progression} %`;
    this.platform = game.platform.name;
    this.ratingLabel = game.rating === null
      ? 'Non noté'
      : `${game.rating}/10`;
  }
}