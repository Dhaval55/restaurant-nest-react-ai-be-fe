import {
    IsBoolean,
    IsNotEmpty,
    IsNumber,
  } from 'class-validator';
  
  export class CreateMenuDto {
    @IsNotEmpty()
    itemName: string;
  
    description: string;
  
    @IsNumber()
    price: number;
  
    @IsNotEmpty()
    category: string;
  
    @IsBoolean()
    isAvailable: boolean;
  
    @IsNumber()
    restaurantId: number;
  }