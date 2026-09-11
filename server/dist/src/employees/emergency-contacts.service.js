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
exports.EmergencyContactsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let EmergencyContactsService = class EmergencyContactsService {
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
    async list(employeeId) {
        await this.assertEmployeeExists(employeeId);
        return this.prisma.employeeEmergencyContact.findMany({
            where: { employeeId },
            orderBy: { isPrimary: 'desc' },
        });
    }
    async create(employeeId, dto) {
        await this.assertEmployeeExists(employeeId);
        return this.prisma.employeeEmergencyContact.create({
            data: { employeeId, ...dto },
        });
    }
    async update(employeeId, contactId, dto) {
        await this.getOwned(employeeId, contactId);
        return this.prisma.employeeEmergencyContact.update({
            where: { id: contactId },
            data: dto,
        });
    }
    async remove(employeeId, contactId) {
        await this.getOwned(employeeId, contactId);
        await this.prisma.employeeEmergencyContact.delete({
            where: { id: contactId },
        });
    }
    async getOwned(employeeId, contactId) {
        const contact = await this.prisma.employeeEmergencyContact.findUnique({
            where: { id: contactId },
        });
        if (!contact || contact.employeeId !== employeeId) {
            throw new common_1.NotFoundException('Emergency contact not found');
        }
        return contact;
    }
};
exports.EmergencyContactsService = EmergencyContactsService;
exports.EmergencyContactsService = EmergencyContactsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EmergencyContactsService);
//# sourceMappingURL=emergency-contacts.service.js.map