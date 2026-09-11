import { PartialType } from '@nestjs/swagger';
import { CreateProjectTargetDto } from './create-project-target.dto';

export class UpdateProjectTargetDto extends PartialType(
  CreateProjectTargetDto,
) {}
