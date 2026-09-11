import { IsString, IsUUID, MaxLength } from 'class-validator';

export class PageViewDto {
  @IsUUID('4')
  sessionId!: string;

  @IsString()
  @MaxLength(500)
  url!: string;

  @IsString()
  @MaxLength(150)
  pageName!: string;
}
