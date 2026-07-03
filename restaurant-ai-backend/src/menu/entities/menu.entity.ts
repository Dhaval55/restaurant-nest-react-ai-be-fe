import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
  } from 'typeorm';
  
  @Entity('menu_items')
  export class Menu {
    @PrimaryGeneratedColumn('increment')
    id: number;
  
    @Column()
    itemName: string;
  
    @Column('text', { nullable: true })
    description: string;
  
    @Column('decimal', {
      precision: 10,
      scale: 2,
    })
    price: number;
  
    @Column()
    category: string;
  
    @Column({ default: true })
    isAvailable: boolean;
  
    @Column()
    restaurantId: number;
  
    @CreateDateColumn({ name: 'created_on' })
    createdOn: Date;
  }