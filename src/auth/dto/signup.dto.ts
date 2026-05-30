import { IsString, IsNotEmpty, IsEmail, IsNumber } from 'class-validator';

export class SignupDto {
  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsNumber()
  age: number;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsEmail()
  email: string;
}