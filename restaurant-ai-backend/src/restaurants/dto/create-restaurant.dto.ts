import { IsNotEmpty } from 'class-validator';

export class CreateRestaurantDto {
  @IsNotEmpty()
  restaurantName: string;

  @IsNotEmpty()
  ownerName: string;

  @IsNotEmpty()
  mobileNumber: string;

  @IsNotEmpty()
  address: string;

  city: string;

  state: string;

  pincode: string;
}