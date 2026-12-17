import { GameStatus } from '../enums/game-status.enum.js';
import type { GameDto } from '../dtos/game.dto.js';
import { GAME_STATUS_LABELS } from './game-status.labels.js';

export class GamePresenter {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly status: GameStatus;
  readonly statusLabel: string;
  readonly progression: number;
  readonly progressionLabel: string;
  readonly ratingLabel: string;
  readonly playtimeLabel: string;
  readonly platform: string;
  readonly genres: string[];

  constructor(game: GameDto) {
    this.id = game.id;
    this.title = game.title;
    this.description = game.description ?? 'Aucune description';
    this.status = game.status;
    this.statusLabel = GAME_STATUS_LABELS[game.status];
    this.progression = game.progression;
    this.progressionLabel = `${game.progression} %`;
    this.ratingLabel = this.formatRating(game.rating);
    this.playtimeLabel = this.formatPlaytime(game.playtime);
    this.platform = game.platform.name;
    this.genres = game.genres.map((genre) => genre.name);
  }

  private formatRating(rating: number | null): string {
    return rating === null ? 'Non noté' : `${rating}/10`;
  }

  private formatPlaytime(minutes: number): string {
    const hours: number = Math.floor(minutes / 60);
    const remainingMinutes: number = minutes % 60;

    if (hours === 0) {
      return `${remainingMinutes} min`;
    }

    if (remainingMinutes === 0) {
      return `${hours} h`;
    }

    return `${hours} h ${remainingMinutes} min`;
  }
}