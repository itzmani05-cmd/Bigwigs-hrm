import { IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';

export class HeartbeatDto {
  @IsUUID('4')
  sessionId!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  currentPath?: string;
}
