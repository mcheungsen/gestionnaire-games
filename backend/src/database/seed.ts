import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';

import { AppModule } from '../app.module.js';
import { Game } from '../games/entities/game.entity.js';
import { Genre } from '../games/entities/genre.entity.js';
import { Platform } from '../games/entities/platform.entity.js';

import { games } from './fixtures/games.fixture.js';
import { genres } from './fixtures/genres.fixture.js';
import { platforms } from './fixtures/platforms.fixture.js';

async function seed(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule);

  try {
    const dataSource = app.get(DataSource);

    await dataSource.transaction(async (manager) => {
      const platformRepository = manager.getRepository(Platform);
      const genreRepository = manager.getRepository(Genre);
      const gameRepository = manager.getRepository(Game);

      // Insertion des plateformes
      for (const platform of platforms) {
        const exists = await platformRepository.existsBy({
          name: platform.name,
        });

        if (!exists) {
          await platformRepository.save(platform);
        }
      }

      // Insertion des genres
      for (const genre of genres) {
        const exists = await genreRepository.existsBy({
          name: genre.name,
        });

        if (!exists) {
          await genreRepository.save(genre);
        }
      }

      // Insertion des jeux
      for (const game of games) {
        const platform = await platformRepository.findOneByOrFail({
          name: game.platform,
        });

        const exists = await gameRepository.existsBy({
          title: game.title,
          platform: { id: platform.id },
        });

        if (exists) {
          continue;
        }

        const gameGenres: Genre[] = [];

        for (const name of game.genres) {
          const genre = await genreRepository.findOneByOrFail({ name });
          gameGenres.push(genre);
        }

        const entity = gameRepository.create({
          ...game,
          platform,
          genres: gameGenres,
        });

        await gameRepository.save(entity);
      }
    });

    console.log('Fixtures chargées avec succès !');
  } finally {
    await app.close();
  }
}

seed().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});