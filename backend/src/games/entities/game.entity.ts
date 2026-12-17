import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  ManyToMany,
  JoinTable,
  type Relation,
} from 'typeorm';

import { GameStatus } from '../enums/game-status.enum.js';
import { Platform } from './platform.entity.js';
import { Genre } from './genre.entity.js';

@Entity('games')
export class Game {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 255 })
  title!: string;

  @Column({ type: 'text', nullable: true })
  description!: string | null;

  @Column({
    type: 'simple-enum',
    enum: GameStatus,
    default: GameStatus.BACKLOG,
  })
  status!: GameStatus;

  @Column({ type: 'integer', default: 0 })
  progression!: number;

  @Column({ type: 'real', nullable: true })
  rating!: number | null;

  @Column({ type: 'integer', default: 0 })
  playtime!: number;

  @ManyToOne(() => Platform, (platform) => platform.games, {
    nullable: false,
  })
  platform!: Relation<Platform>;

  @ManyToMany(() => Genre, (genre) => genre.games)
  @JoinTable({
    name: 'game_genres',
  })
  genres!: Relation<Genre[]>;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}