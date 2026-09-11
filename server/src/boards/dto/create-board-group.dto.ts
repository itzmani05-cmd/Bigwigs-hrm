import { IsOptional, IsString, MinLength } from 'class-validator';

export class CreateBoardGroupDto {
  @IsString()
  @MinLength(1)
  name: string;

  @IsOptional()
  @IsString()
  color?: string;
}
