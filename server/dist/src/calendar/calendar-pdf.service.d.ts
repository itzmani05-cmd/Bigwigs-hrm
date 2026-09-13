import { CalendarService } from './calendar.service';
export declare class CalendarPdfService {
    private readonly calendarService;
    constructor(calendarService: CalendarService);
    generateMonthPdf(year: number, month: number): Promise<Buffer>;
    generateYearPdf(year: number): Promise<Buffer>;
    private drawTitle;
    private render;
}
