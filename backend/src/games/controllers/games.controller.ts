import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseInterceptors,
} from '@nestjs/common';

import {
  GamePresenter,
  GameListPresenter,
} from '@projet/shared';

import { GamesService } from '../services/games.service.js';
import { CreateGameInput } from '../inputs/create-game.input.js';
import { UpdateGameInput } from '../inputs/update-game.input.js';

import { toPresenter } from '../../common/utils/to-presenter.util.js';

@Controller('games')
@UseInterceptors(ClassSerializerInterceptor)
export class GamesController {
  constructor(
    private readonly gamesService: GamesService,
  ) {}

  @Get()
  async findAll(): Promise<GameListPresenter[]> {
    const games = await this.gamesService.findAll();

    return games.map(game =>
      toPresenter(GameListPresenter, game),
    );
  }

  @Get(':id')
  async findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<GamePresenter> {
    const game = await this.gamesService.findOne(id);

    return toPresenter(GamePresenter, game);
  }

  @Post()
  async create(
    @Body() input: CreateGameInput,
  ): Promise<GamePresenter> {
    const game = await this.gamesService.create(input);

    return toPresenter(GamePresenter, game);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateGameInput,
  ): Promise<GamePresenter> {
    const game = await this.gamesService.update(id, input);

    return toPresenter(GamePresenter, game);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.gamesService.remove(id);
  }
}