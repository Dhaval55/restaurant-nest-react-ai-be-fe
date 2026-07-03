import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    OneToOne,
  } from 'typeorm';
  
  import { Restaurant } from '../../restaurants/entities/restaurant.entity';
  
  @Entity('users')
  export class User {
    @PrimaryGeneratedColumn('increment')
    id: number;
  
    @Column()
    name: string;
  
    @Column({ unique: true })
    email: string;
  
    @Column()
    password: string;
  
    @Column({ default: 'OWNER' })
    role: string;
  
    @OneToOne(
      () => Restaurant,
      (restaurant) => restaurant.user,
    )
    restaurant: Restaurant;
  
    @CreateDateColumn({ name: 'created_on' })
    createdOn: Date;
  }