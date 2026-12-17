import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  type Relation,
} from 'typeorm';
import { Game } from './game.entity.js';

@Entity('platforms')
export class Platform {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @OneToMany(() => Game, (game) => game.platform)
  games!: Relation<Game[]>;
}