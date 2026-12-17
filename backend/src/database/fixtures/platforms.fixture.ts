import type { Platform } from '../../games/entities/platform.entity.js';

export const platforms: Pick<Platform, 'name'>[] = [
  { name: 'PC' },
  { name: 'PlayStation 5' },
  { name: 'Xbox Series X' },
  { name: 'Nintendo Switch' },
];