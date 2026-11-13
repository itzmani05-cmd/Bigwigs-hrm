import { IsInt, IsObject, Min } from 'class-validator';

export class SaveProjectSheetDto {
  /** The sheet version this edit was made on (0 when the project has no sheet yet). */
  @IsInt()
  @Min(0)
  baseVersion!: number;

  /** The spreadsheet editor's workbook snapshot. */
  @IsObject()
  data!: Record<string, unknown>;
}
