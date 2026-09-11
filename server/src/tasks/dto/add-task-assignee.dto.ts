import { IsUUID } from 'class-validator';

export class AddTaskAssigneeDto {
  @IsUUID('4')
  employeeId: string;
}
