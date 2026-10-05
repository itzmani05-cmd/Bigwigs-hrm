import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateAssetDto } from './create-asset.dto';

/** Status changes go through the assign/return/maintenance/retire actions. */
export class UpdateAssetDto extends PartialType(
  OmitType(CreateAssetDto, ['assetTag'] as const),
) {}
