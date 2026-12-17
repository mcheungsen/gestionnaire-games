import {
  ArrayUnique,
  IsArray,
  IsEnum,
  IsInt,
  IsNumber,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';

import { GameStatus } from '@projet/shared';
import type { CreateGameDto } from '@projet/shared';

export class CreateGameInput implements CreateGameDto {
  @IsString()
  @Matches(/\S/, { message: 'Le titre est obligatoire.' })
  @MaxLength(255)
  title!: string;

  @ValidateIf((_, value) => value !== null)
  @IsString()
  description!: string | null;

  @IsEnum(GameStatus)
  status!: GameStatus;

  @IsInt()
  @Min(0)
  @Max(100)
  progression!: number;

  @ValidateIf((_, value) => value !== null)
  @IsNumber()
  @Min(0)
  @Max(10)
  rating!: number | null;

  @IsInt()
  @Min(0)
  playtime!: number;

  @IsInt()
  @Min(1)
  platformId!: number;

  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  genreIds!: number[];
}