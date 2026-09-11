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
exports.CorrectAttendanceDto = exports.ATTENDANCE_STATUSES = void 0;
const class_validator_1 = require("class-validator");
exports.ATTENDANCE_STATUSES = [
    'PRESENT',
    'LATE',
    'EARLY_CHECKOUT',
    'ABSENT',
];
class CorrectAttendanceDto {
    checkInAt;
    checkOutAt;
    status;
    reason;
}
exports.CorrectAttendanceDto = CorrectAttendanceDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CorrectAttendanceDto.prototype, "checkInAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CorrectAttendanceDto.prototype, "checkOutAt", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsIn)(exports.ATTENDANCE_STATUSES),
    __metadata("design:type", String)
], CorrectAttendanceDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    __metadata("design:type", String)
], CorrectAttendanceDto.prototype, "reason", void 0);
//# sourceMappingURL=correct-attendance.dto.js.map