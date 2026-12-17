import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import type { GameDto, GameSummaryDto } from '@projet/shared';

import { Game } from '../entities/game.entity.js';
import { GameMapper } from '../mappers/game.mapper.js';

@Injectable()
export class GamesService {
  constructor(
    @InjectRepository(Game)
    private readonly gameRepository: Repository<Game>,
  ) {}

  async findAll(): Promise<GameSummaryDto[]> {
    const games: Game[] = await this.gameRepository.find({
      relations: {
        platform: true,
      },
      order: {
        title: 'ASC',
      },
    });

    return games.map((game) => GameMapper.toSummaryDto(game));
  }

  async findOne(id: number): Promise<GameDto> {
    const game: Game | null = await this.gameRepository.findOne({
      where: { id },
      relations: {
        platform: true,
        genres: true,
      },
    });

    if (game === null) {
      throw new NotFoundException(`Le jeu ${id} est introuvable.`);
    }

    return GameMapper.toDto(game);
  }
}