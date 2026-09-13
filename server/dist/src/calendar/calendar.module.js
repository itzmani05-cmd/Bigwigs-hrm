"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalendarModule = void 0;
const common_1 = require("@nestjs/common");
const calendar_controller_1 = require("./calendar.controller");
const calendar_pdf_service_1 = require("./calendar-pdf.service");
const calendar_service_1 = require("./calendar.service");
const events_controller_1 = require("./events.controller");
const events_service_1 = require("./events.service");
const holidays_controller_1 = require("./holidays.controller");
const holidays_service_1 = require("./holidays.service");
let CalendarModule = class CalendarModule {
};
exports.CalendarModule = CalendarModule;
exports.CalendarModule = CalendarModule = __decorate([
    (0, common_1.Module)({
        controllers: [holidays_controller_1.HolidaysController, events_controller_1.EventsController, calendar_controller_1.CalendarController],
        providers: [
            holidays_service_1.HolidaysService,
            events_service_1.EventsService,
            calendar_service_1.CalendarService,
            calendar_pdf_service_1.CalendarPdfService,
        ],
    })
], CalendarModule);
//# sourceMappingURL=calendar.module.js.map