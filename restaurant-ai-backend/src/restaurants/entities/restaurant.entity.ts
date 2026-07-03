import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    OneToOne,
    JoinColumn,
  } from 'typeorm';
  
  import { User } from '../../users/entities/user.entity';
  
  @Entity('restaurants')
  export class Restaurant {
    @PrimaryGeneratedColumn('increment')
    id: number;
  
    @Column()
    restaurantName: string;
  
    @Column()
    ownerName: string;
  
    @Column()
    mobileNumber: string;
  
    @Column()
    address: string;
  
    @Column({ nullable: true })
    city: string;
  
    @Column({ nullable: true })
    state: string;
  
    @Column({ nullable: true })
    pincode: string;
  
    @Column({ default: true })
    isActive: boolean;
  
    @OneToOne(() => User)
    @JoinColumn({ name: 'user_id' })
    user: User;
  
    @CreateDateColumn({ name: 'created_on' })
    createdOn: Date;
  }