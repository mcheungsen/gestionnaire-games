import { Controller, Get } from '@nestjs/common';

import type { PlatformDto } from '@projet/shared';
import { PlatformsService } from '../services/platforms.service.js';

@Controller('platforms')
export class PlatformsController {
  constructor(
    private readonly platformsService: PlatformsService,
  ) {}

  @Get()
  findAll(): Promise<PlatformDto[]> {
    return this.platformsService.findAll();
  }
}