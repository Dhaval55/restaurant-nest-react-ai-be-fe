import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
  } from 'typeorm';
  
  @Entity('orders')
  export class Order {
    @PrimaryGeneratedColumn('increment')
    id: number;
  
    @Column()
    customerName: string;
  
    @Column()
    customerMobile: string;
  
    @Column()
    restaurantId: number;
  
    @Column('jsonb')
    items: any;
  
    @Column('decimal', {
      precision: 10,
      scale: 2,
    })
    totalAmount: number;
  
    @Column({
      default: 'PENDING',
    })
    status: string;
  
    @CreateDateColumn({ name: 'created_on' })
    createdOn: Date;
  }