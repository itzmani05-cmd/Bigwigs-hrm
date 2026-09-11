import { IsInt, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateDocumentDto {
  @IsString()
  @MinLength(1)
  documentType: string;

  @IsString()
  @MinLength(1)
  documentName: string;

  @IsString()
  @MinLength(1)
  storagePath: string;

  @IsOptional()
  @IsInt()
  fileSize?: number;

  @IsOptional()
  @IsString()
  mimeType?: string;

  @IsOptional()
  @IsString()
  expiresAt?: string;
}
