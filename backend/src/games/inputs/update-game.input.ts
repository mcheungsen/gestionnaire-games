import { PartialType } from '@nestjs/mapped-types';
import type { UpdateGameDto } from '@projet/shared';
import { CreateGameInput } from './create-game.input.js';

export class UpdateGameInput
  extends PartialType(CreateGameInput, {
    skipNullProperties: false,
  })
  implements UpdateGameDto {}