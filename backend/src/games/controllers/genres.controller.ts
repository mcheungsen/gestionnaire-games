import { Controller, Get } from '@nestjs/common';

import type { GenreDto } from '@projet/shared';
import { GenresService } from '../services/genres.service.js';

@Controller('genres')
export class GenresController {
  constructor(
    private readonly genresService: GenresService,
  ) {}

  @Get()
  findAll(): Promise<GenreDto[]> {
    return this.genresService.findAll();
  }
}