import { Module } from '@nestjs/common';
import {
  AssetRequestsController,
  MyAssetsController,
} from './asset-requests.controller';
import { AssetRequestsService } from './asset-requests.service';
import { AssetSetupController } from './asset-setup.controller';
import { AssetSetupService } from './asset-setup.service';
import { AssetsController } from './assets.controller';
import { AssetsService } from './assets.service';

/** Asset register: inventory, hand-overs, repairs and employee requests. */
@Module({
  controllers: [
    AssetsController,
    AssetSetupController,
    AssetRequestsController,
    MyAssetsController,
  ],
  providers: [AssetsService, AssetSetupService, AssetRequestsService],
})
export class AssetsModule {}
