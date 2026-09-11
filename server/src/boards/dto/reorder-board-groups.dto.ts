import { Type } from 'class-transformer';
import { ArrayMinSize, IsUUID, ValidateNested } from 'class-validator';

class GroupOrderEntry {
  @IsUUID('4')
  id: string;
}

export class ReorderBoardGroupsDto {
  @ValidateNested({ each: true })
  @Type(() => GroupOrderEntry)
  @ArrayMinSize(1)
  groups: GroupOrderEntry[];
}
