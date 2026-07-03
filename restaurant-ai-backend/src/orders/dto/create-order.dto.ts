import {
    IsArray,
    IsNotEmpty,
    IsNumber,
  } from 'class-validator';
  
  export class CreateOrderDto {
    @IsNotEmpty()
    customerName: string;
  
    @IsNotEmpty()
    customerMobile: string;
  
    @IsNumber()
    restaurantId: number;
  
    @IsArray()
    items: any[];
  
    @IsNumber()
    totalAmount: number;
  }