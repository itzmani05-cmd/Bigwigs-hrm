import { IsIn, IsOptional, IsString, IsUUID } from 'class-validator';
import { TASK_PRIORITIES } from './create-task.dto';

export class QueryTasksDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsIn(TASK_PRIORITIES)
  priority?: string;

  @IsOptional()
  @IsUUID('4')
  groupId?: string;

  @IsOptional()
  @IsUUID('4')
  assigneeId?: string;
}
