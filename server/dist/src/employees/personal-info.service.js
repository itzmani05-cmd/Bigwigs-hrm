"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PersonalInfoService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PersonalInfoService = class PersonalInfoService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async assertEmployeeExists(employeeId) {
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
        });
        if (!employee) {
            throw new common_1.NotFoundException('Employee not found');
        }
    }
    async get(employeeId) {
        await this.assertEmployeeExists(employeeId);
        return this.prisma.employeePersonalInfo.findUnique({
            where: { employeeId },
        });
    }
    async upsert(employeeId, dto) {
        await this.assertEmployeeExists(employeeId);
        const data = {
            ...dto,
            dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
        };
        return this.prisma.employeePersonalInfo.upsert({
            where: { employeeId },
            create: { employeeId, ...data },
            update: data,
        });
    }
};
exports.PersonalInfoService = PersonalInfoService;
exports.PersonalInfoService = PersonalInfoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PersonalInfoService);
//# sourceMappingURL=personal-info.service.js.map