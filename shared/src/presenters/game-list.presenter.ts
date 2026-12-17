import { Expose } from 'class-transformer';

import type { GameSummaryDto } from '../dtos/game-summary.dto.js';
import type { PlatformDto } from '../dtos/platform.dto.js';
import type { GameStatus } from '../enums/game-status.enum.js';

import { GAME_STATUS_LABELS } from './game-status.labels.js';

export class GameListPresenter implements GameSummaryDto {
  @Expose()
  id!: number;

  @Expose()
  title!: string;

  @Expose()
  status!: GameStatus;

  @Expose()
  progression!: number;

  @Expose()
  rating!: number | null;

  @Expose()
  platform!: PlatformDto;

  @Expose({ toPlainOnly: true })
  get statusLabel(): string {
    return GAME_STATUS_LABELS[this.status];
  }

  @Expose({ toPlainOnly: true })
  get progressionLabel(): string {
    return `${this.progression} %`;
  }

  @Expose({ toPlainOnly: true })
  get ratingLabel(): string {
    return this.rating === null
      ? 'Non noté'
      : `${this.rating}/10`;
  }

  @Expose({ toPlainOnly: true })
  get platformLabel(): string {
    return this.platform.name;
  }
}