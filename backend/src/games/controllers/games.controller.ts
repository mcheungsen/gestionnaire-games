import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import type { GameDto, GameSummaryDto } from '@projet/shared';
import { GamesService } from '../services/games.service.js';

@Controller('games')
export class GamesController {
  constructor(
    private readonly gamesService: GamesService,
  ) {}

  @Get()
  findAll(): Promise<GameSummaryDto[]> {
    return this.gamesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<GameDto> {
    return this.gamesService.findOne(id);
  }
}