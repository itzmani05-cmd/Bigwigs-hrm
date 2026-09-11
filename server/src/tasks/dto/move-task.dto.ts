import { IsInt, IsOptional, IsUUID, Min } from 'class-validator';

export class MoveTaskDto {
  @IsUUID('4')
  groupId: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  position?: number;
}
