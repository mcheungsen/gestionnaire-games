import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './entities/game.entity.js';
import { Genre } from './entities/genre.entity.js';
import { Platform } from './entities/platform.entity.js';
import { GamesService } from './services/games.service.js';
import { GamesController } from './controllers/games.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Game,
      Genre,
      Platform,
    ]),
  ],
  providers: [GamesService],
  controllers: [GamesController],
})
export class GamesModule {}