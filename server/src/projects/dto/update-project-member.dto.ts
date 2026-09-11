import { IsIn } from 'class-validator';
import { PROJECT_MEMBER_ROLES } from './add-project-member.dto';

export class UpdateProjectMemberDto {
  @IsIn(PROJECT_MEMBER_ROLES)
  role: string;
}
