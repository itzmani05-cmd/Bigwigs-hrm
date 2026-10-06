import { IsOptional, IsString, MinLength } from 'class-validator';

/** Multipart form fields sent alongside the uploaded `file`. */
export class CreateDocumentDto {
  @IsString()
  @MinLength(1)
  documentType: string;

  @IsString()
  @MinLength(1)
  documentName: string;

  @IsOptional()
  @IsString()
  expiresAt?: string;
}
