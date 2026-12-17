import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  type Relation,
} from 'typeorm';
import { Game } from './game.entity.js';

@Entity('genres')
export class Genre {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @ManyToMany(() => Game, (game) => game.genres)
  games!: Relation<Game[]>;
}