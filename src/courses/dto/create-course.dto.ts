import { IsString, IsNotEmpty, IsNumber, Min, Max, IsArray, IsOptional } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty({ message: 'Course name is required' })
  name: string;

  @IsNumber()
  @Min(0, { message: 'Grade must not be less than 0' })
  @Max(100, { message: 'Grade must not be more than 100' })
  grade: number;

  @IsArray()
  @IsOptional()
  students?: any[];
}