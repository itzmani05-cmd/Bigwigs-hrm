import { PartialType } from '@nestjs/swagger';
import { IsBoolean, IsOptional } from 'class-validator';
import { CreateBoardGroupDto } from './create-board-group.dto';

export class UpdateBoardGroupDto extends PartialType(CreateBoardGroupDto) {
  @IsOptional()
  @IsBoolean()
  isDone?: boolean;
}
