import { IsUUID } from 'class-validator';

export class PageLeaveDto {
  @IsUUID('4')
  sessionId!: string;
}
