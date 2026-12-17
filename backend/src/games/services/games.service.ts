import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository, Not } from 'typeorm';

import type {
  CreateGameDto,
  GameDto,
  GameSummaryDto,
  UpdateGameDto,
} from '@projet/shared';

import { Game } from '../entities/game.entity.js';
import { Genre } from '../entities/genre.entity.js';
import { Platform } from '../entities/platform.entity.js';
import { GameMapper } from '../mappers/game.mapper.js';

@Injectable()
export class GamesService {

  constructor(
    @InjectRepository(Game)
    private readonly gameRepository: Repository<Game>,

    @InjectRepository(Platform)
    private readonly platformRepository: Repository<Platform>,

    @InjectRepository(Genre)
    private readonly genreRepository: Repository<Genre>,
  ) { }

  private async getGameById(id: number): Promise<Game> {
    const game = await this.gameRepository.findOne({
      where: { id },
      relations: {
        platform: true,
        genres: true,
      },
    });

    if (game === null) {
      throw new NotFoundException(`Le jeu ${id} est introuvable.`);
    }

    return game;
  }

  async create(input: CreateGameDto): Promise<GameDto> {
    const { platformId, genreIds, ...gameData } = input;

    const platform = await this.getPlatformById(platformId);
    const genres = await this.getGenresByIds(genreIds);

    const exists = await this.gameRepository.existsBy({
      title: gameData.title,
      platform: { id: platformId },
    });

    if (exists) {
      throw new ConflictException(
        'Ce jeu existe déjà sur cette plateforme.',
      );
    }

    const game = this.gameRepository.create({
      ...gameData,
      platform,
      genres,
    });

    const savedGame = await this.gameRepository.save(game);

    return this.findOne(savedGame.id);
  }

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
    const game = await this.getGameById(id);

    return GameMapper.toDto(game);
  }

  private async getPlatformById(id: number): Promise<Platform> {
    const platform = await this.platformRepository.findOneBy({ id });

    if (platform === null) {
      throw new NotFoundException(
        `La plateforme ${id} est introuvable.`,
      );
    }

    return platform;
  }

  private async getGenresByIds(ids: number[]): Promise<Genre[]> {
    if (ids.length === 0) {
      return [];
    }

    const genres = await this.genreRepository.findBy({
      id: In(ids),
    });

    if (genres.length !== ids.length) {
      throw new NotFoundException(
        'Un ou plusieurs genres sont introuvables.',
      );
    }

    return genres;
  }
  async update(id: number, input: UpdateGameDto): Promise<GameDto> {
    const game = await this.getGameById(id);

    if (game === null) {
      throw new NotFoundException(`Le jeu ${id} est introuvable.`);
    }

    const { platformId, genreIds, ...gameData } = input;

    if (platformId !== undefined) {
      game.platform = await this.getPlatformById(platformId);
    }

    if (genreIds !== undefined) {
      game.genres = await this.getGenresByIds(genreIds);
    }

    this.gameRepository.merge(game, gameData);

    const exists = await this.gameRepository.existsBy({
      id: Not(id),
      title: game.title,
      platform: { id: game.platform.id },
    });

    if (exists) {
      throw new ConflictException(
        'Ce jeu existe déjà sur cette plateforme.',
      );
    }

    await this.gameRepository.save(game);

    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const game = await this.gameRepository.findOneBy({ id });

    if (game === null) {
      throw new NotFoundException(
        `Le jeu ${id} est introuvable.`,
      );
    }

    await this.gameRepository.remove(game);
  }
}