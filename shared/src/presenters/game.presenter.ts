import { Expose } from 'class-transformer';

import type { GameDto } from '../dtos/game.dto.js';
import type { GenreDto } from '../dtos/genre.dto.js';

import { GameListPresenter } from './game-list.presenter.js';

export class GamePresenter
  extends GameListPresenter
  implements GameDto
{
  @Expose()
  description!: string | null;

  @Expose()
  playtime!: number;

  @Expose()
  genres!: GenreDto[];

  @Expose()
  createdAt!: string;

  @Expose()
  updatedAt!: string;

  @Expose({ toPlainOnly: true })
  get descriptionLabel(): string {
    return this.description ?? 'Aucune description';
  }

  @Expose({ toPlainOnly: true })
  get genreLabels(): string[] {
    return this.genres.map(genre => genre.name);
  }

  @Expose({ toPlainOnly: true })
  get playtimeLabel(): string {
    const hours = Math.floor(this.playtime / 60);
    const minutes = this.playtime % 60;

    if (hours === 0) {
      return `${minutes} min`;
    }

    if (minutes === 0) {
      return `${hours} h`;
    }

    return `${hours} h ${minutes} min`;
  }
}