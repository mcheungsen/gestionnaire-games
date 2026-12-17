import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import type { PlatformDto } from '@projet/shared';
import { Platform } from '../entities/platform.entity.js';

@Injectable()
export class PlatformsService {
  constructor(
    @InjectRepository(Platform)
    private readonly platformRepository: Repository<Platform>,
  ) {}

  async findAll(): Promise<PlatformDto[]> {
    const platforms = await this.platformRepository.find({
      order: {
        name: 'ASC',
      },
    });

    return platforms.map((platform): PlatformDto => ({
      id: platform.id,
      name: platform.name,
    }));
  }
}