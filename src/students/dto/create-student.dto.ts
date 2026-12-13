import { IsString, IsInt, Min, IsNotEmpty } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsInt()
  @Min(1)
  age!: number;

  @IsString()
  @IsNotEmpty()
  className!: string;
}