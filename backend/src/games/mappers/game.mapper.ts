import type { GameDto, GameSummaryDto } from '@projet/shared';
import type { Game } from '../entities/game.entity.js';

export class GameMapper {
  static toSummaryDto(game: Game): GameSummaryDto {
    return {
      id: game.id,
      title: game.title,
      status: game.status,
      progression: game.progression,
      rating: game.rating,
      platform: {
        id: game.platform.id,
        name: game.platform.name,
      },
    };
  }

  static toDto(game: Game): GameDto {
    return {
      ...this.toSummaryDto(game),
      description: game.description,
      playtime: game.playtime,
      genres: game.genres.map((genre) => ({
        id: genre.id,
        name: genre.name,
      })),
      createdAt: game.createdAt.toISOString(),
      updatedAt: game.updatedAt.toISOString(),
    };
  }
}