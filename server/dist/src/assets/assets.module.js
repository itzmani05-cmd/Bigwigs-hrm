"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetsModule = void 0;
const common_1 = require("@nestjs/common");
const asset_requests_controller_1 = require("./asset-requests.controller");
const asset_requests_service_1 = require("./asset-requests.service");
const asset_setup_controller_1 = require("./asset-setup.controller");
const asset_setup_service_1 = require("./asset-setup.service");
const assets_controller_1 = require("./assets.controller");
const assets_service_1 = require("./assets.service");
let AssetsModule = class AssetsModule {
};
exports.AssetsModule = AssetsModule;
exports.AssetsModule = AssetsModule = __decorate([
    (0, common_1.Module)({
        controllers: [
            assets_controller_1.AssetsController,
            asset_setup_controller_1.AssetSetupController,
            asset_requests_controller_1.AssetRequestsController,
            asset_requests_controller_1.MyAssetsController,
        ],
        providers: [assets_service_1.AssetsService, asset_setup_service_1.AssetSetupService, asset_requests_service_1.AssetRequestsService],
    })
], AssetsModule);
//# sourceMappingURL=assets.module.js.map