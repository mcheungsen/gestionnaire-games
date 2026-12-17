import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Game } from './entities/game.entity.js';
import { Genre } from './entities/genre.entity.js';
import { Platform } from './entities/platform.entity.js';
import { GamesService } from './services/games.service.js';
import { GamesController } from './controllers/games.controller.js';
import { GenresService } from './services/genres.service.js';
import { PlatformsService } from './services/platforms.service.js';
import { GenresController } from './controllers/genres.controller.js';
import { PlatformsController } from './controllers/platforms.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Game,
      Genre,
      Platform,
    ]),
  ],
  providers: [GamesService, GenresService, PlatformsService],
  controllers: [GamesController, GenresController, PlatformsController],
})
export class GamesModule {}