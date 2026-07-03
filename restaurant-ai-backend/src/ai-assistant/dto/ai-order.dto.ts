import {
    IsNumber,
    IsString,
  } from 'class-validator';
  
  export class AiOrderDto {
    @IsString()
    message: string;
  
    @IsString()
    customerName: string;
  
    @IsString()
    customerMobile: string;
  
    @IsNumber()
    restaurantId: number;
  }