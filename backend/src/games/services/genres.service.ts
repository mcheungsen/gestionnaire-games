import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import type { GenreDto } from '@projet/shared';
import { Genre } from '../entities/genre.entity.js';

@Injectable()
export class GenresService {
  constructor(
    @InjectRepository(Genre)
    private readonly genreRepository: Repository<Genre>,
  ) {}

  async findAll(): Promise<GenreDto[]> {
    const genres = await this.genreRepository.find({
      order: {
        name: 'ASC',
      },
    });

    return genres.map((genre): GenreDto => ({
      id: genre.id,
      name: genre.name,
    }));
  }
}