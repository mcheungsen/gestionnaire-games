import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Delete,
  HttpCode,
  HttpStatus
} from '@nestjs/common';

import type { GameDto, GameSummaryDto } from '@projet/shared';
import { GamesService } from '../services/games.service.js';
import { Patch } from '@nestjs/common';
import { UpdateGameInput } from '../inputs/update-game.input.js';
import { CreateGameInput } from '../inputs/create-game.input.js';

@Controller('games')
export class GamesController {
  constructor(
    private readonly gamesService: GamesService,
  ) { }

  @Get()
  findAll(): Promise<GameSummaryDto[]> {
    return this.gamesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<GameDto> {
    return this.gamesService.findOne(id);
  }

  @Post()
  create(@Body() input: CreateGameInput): Promise<GameDto> {
    return this.gamesService.create(input);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() input: UpdateGameInput,
  ): Promise<GameDto> {
    return this.gamesService.update(id, input);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<void> {
    return this.gamesService.remove(id);
  }

}