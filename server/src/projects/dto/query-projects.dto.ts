import { IsIn, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { PROJECT_PRIORITIES, PROJECT_STATUSES } from './create-project.dto';

export class QueryProjectsDto extends PaginationQueryDto {
  @IsOptional()
  @IsIn(PROJECT_STATUSES)
  status?: string;

  @IsOptional()
  @IsIn(PROJECT_PRIORITIES)
  priority?: string;
}
