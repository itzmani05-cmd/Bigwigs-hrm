import { IsOptional, IsString } from 'class-validator';

export class DecideLeaveDto {
  @IsOptional()
  @IsString()
  comments?: string;
}
