import { plainToInstance } from 'class-transformer';
import type { Class } from '@projet/shared';

export function toPresenter<T extends object>(
  presenter: Class<T>,
  data: object,
): T {
  return plainToInstance(presenter, data, {
    excludeExtraneousValues: true,
  });
}