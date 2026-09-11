import { IsUUID } from 'class-validator';

export class AddAttendeeDto {
  @IsUUID('4')
  employeeId: string;
}
