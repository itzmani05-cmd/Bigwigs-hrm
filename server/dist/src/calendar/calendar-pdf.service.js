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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalendarPdfService = void 0;
const common_1 = require("@nestjs/common");
const pdfkit_1 = __importDefault(require("pdfkit"));
const calendar_service_1 = require("./calendar.service");
const COMPANY_NAME = 'BIGWIGS TECHNOLOGIES PRIVATE LIMITED';
const MONTH_NAMES = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
];
const WEEKDAY_NAMES = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
];
const HEADER_FILL = '#262626';
const HEADER_TEXT = '#ffffff';
const BORDER_COLOR = '#999999';
const TEXT_COLOR = '#1a1a1a';
const PADDING_X = 6;
const PADDING_Y = 6;
const LINE_GAP = 2;
const COLUMNS = [
    { key: 'month', label: 'Month', width: 0.14 },
    { key: 'count', label: 'No. of Days', width: 0.13 },
    { key: 'date', label: 'Date', width: 0.19 },
    { key: 'day', label: 'Day', width: 0.15 },
    { key: 'holiday', label: 'Holiday', width: 0.24 },
    { key: 'type', label: 'Type of Holiday', width: 0.15 },
];
const ordinalDay = (day) => {
    const j = day % 10;
    const k = day % 100;
    let suffix = 'th';
    if (j === 1 && k !== 11)
        suffix = 'st';
    else if (j === 2 && k !== 12)
        suffix = 'nd';
    else if (j === 3 && k !== 13)
        suffix = 'rd';
    return `${String(day).padStart(2, '0')}${suffix}`;
};
const titleCase = (value) => value.charAt(0) + value.slice(1).toLowerCase();
const buildMonthRows = (year, holidays, monthFilter) => {
    const monthIndexes = monthFilter !== undefined ? [monthFilter] : [...Array(12).keys()];
    const rows = monthIndexes.map((monthIndex) => ({
        monthIndex,
        holidays: [],
    }));
    const rowByMonth = new Map(rows.map((row) => [row.monthIndex, row]));
    for (const holiday of holidays) {
        const date = new Date(holiday.holidayDate);
        if (date.getUTCFullYear() !== year)
            continue;
        const row = rowByMonth.get(date.getUTCMonth());
        if (!row)
            continue;
        row.holidays.push({
            day: date.getUTCDate(),
            dateLabel: `${ordinalDay(date.getUTCDate())} ${MONTH_NAMES[date.getUTCMonth()]}`,
            weekday: WEEKDAY_NAMES[date.getUTCDay()],
            name: holiday.name,
            typeLabel: `${titleCase(holiday.holidayType)}${holiday.isOptional ? '*' : ''}`,
        });
    }
    rows.forEach((row) => row.holidays.sort((a, b) => a.day - b.day));
    return rows;
};
class TableLayout {
    contentX;
    contentWidth;
    colWidths;
    colX;
    constructor(contentX, contentWidth, fractions) {
        this.contentX = contentX;
        this.contentWidth = contentWidth;
        this.colWidths = fractions.map((fraction) => contentWidth * fraction);
        const x = [];
        let cursor = contentX;
        for (const width of this.colWidths) {
            x.push(cursor);
            cursor += width;
        }
        this.colX = x;
    }
}
const cellInnerWidth = (layout, colIndex) => layout.colWidths[colIndex] - PADDING_X * 2;
const centeredText = (doc, text, x, y, width, height) => {
    const textHeight = doc.heightOfString(text, { width, align: 'center' });
    doc.text(text, x, y + Math.max(0, (height - textHeight) / 2), {
        width,
        align: 'center',
    });
};
const drawHeaderRow = (doc, layout, y) => {
    doc.font('Helvetica-Bold').fontSize(9);
    const height = Math.max(...COLUMNS.map((column, index) => doc.heightOfString(column.label, {
        width: cellInnerWidth(layout, index),
    }))) +
        PADDING_Y * 2;
    COLUMNS.forEach((column, index) => {
        const x = layout.colX[index];
        const width = layout.colWidths[index];
        doc.rect(x, y, width, height).fillAndStroke(HEADER_FILL, BORDER_COLOR);
        doc.fillColor(HEADER_TEXT);
        centeredText(doc, column.label, x + PADDING_X, y, cellInnerWidth(layout, index), height);
    });
    return y + height;
};
const measureHolidayRowHeight = (doc, layout, holidays) => {
    doc.font('Helvetica').fontSize(8.5);
    let contentHeight = 0;
    holidays.forEach((holiday) => {
        const lineHeight = Math.max(doc.heightOfString(holiday.dateLabel, {
            width: cellInnerWidth(layout, 2),
        }), doc.heightOfString(holiday.weekday, { width: cellInnerWidth(layout, 3) }), doc.heightOfString(holiday.name, { width: cellInnerWidth(layout, 4) }), doc.heightOfString(holiday.typeLabel, {
            width: cellInnerWidth(layout, 5),
        }));
        contentHeight += lineHeight + LINE_GAP;
    });
    return Math.max(30, contentHeight + PADDING_Y * 2 - LINE_GAP);
};
const drawMergedCell = (doc, x, y, width, height, text, options = {}) => {
    doc.rect(x, y, width, height).stroke(BORDER_COLOR);
    doc
        .font(options.bold ? 'Helvetica-Bold' : 'Helvetica')
        .fontSize(9)
        .fillColor(TEXT_COLOR);
    centeredText(doc, text, x + PADDING_X, y, width - PADDING_X * 2, height);
};
const measureSummaryRowHeight = (doc, labels) => {
    doc.fontSize(9);
    return (Math.max(24, ...labels.map(([text, width]) => doc.heightOfString(text, { width }))) +
        PADDING_Y * 2);
};
const drawMonthRow = (doc, layout, y, row) => {
    const mergedWidth = layout.colWidths[2] +
        layout.colWidths[3] +
        layout.colWidths[4] +
        layout.colWidths[5];
    if (row.holidays.length === 0) {
        const height = measureSummaryRowHeight(doc, [
            [MONTH_NAMES[row.monthIndex], cellInnerWidth(layout, 0)],
            ['No Holiday', mergedWidth - PADDING_X * 2],
        ]);
        drawMergedCell(doc, layout.colX[0], y, layout.colWidths[0], height, MONTH_NAMES[row.monthIndex]);
        drawMergedCell(doc, layout.colX[1], y, layout.colWidths[1], height, '-');
        drawMergedCell(doc, layout.colX[2], y, mergedWidth, height, 'No Holiday', {
            bold: true,
        });
        return y + height;
    }
    const height = measureHolidayRowHeight(doc, layout, row.holidays);
    doc.rect(layout.colX[0], y, layout.colWidths[0], height).stroke(BORDER_COLOR);
    doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor(TEXT_COLOR)
        .text(MONTH_NAMES[row.monthIndex], layout.colX[0] + PADDING_X, y + height / 2 - 5, {
        width: layout.colWidths[0] - PADDING_X * 2,
        align: 'center',
    });
    doc.rect(layout.colX[1], y, layout.colWidths[1], height).stroke(BORDER_COLOR);
    doc.text(String(row.holidays.length), layout.colX[1] + PADDING_X, y + height / 2 - 5, {
        width: layout.colWidths[1] - PADDING_X * 2,
        align: 'center',
    });
    [2, 3, 4, 5].forEach((colIndex) => {
        doc
            .rect(layout.colX[colIndex], y, layout.colWidths[colIndex], height)
            .stroke(BORDER_COLOR);
    });
    doc.font('Helvetica').fontSize(8.5).fillColor(TEXT_COLOR);
    let lineY = y + PADDING_Y;
    row.holidays.forEach((holiday) => {
        const values = [
            [2, holiday.dateLabel],
            [3, holiday.weekday],
            [4, holiday.name],
            [5, holiday.typeLabel],
        ];
        const lineHeight = Math.max(...values.map(([colIndex, text]) => doc.heightOfString(text, { width: cellInnerWidth(layout, colIndex) })));
        values.forEach(([colIndex, text]) => {
            doc.text(text, layout.colX[colIndex] + PADDING_X, lineY, {
                width: cellInnerWidth(layout, colIndex),
                align: 'center',
            });
        });
        lineY += lineHeight + LINE_GAP;
    });
    return y + height;
};
const drawHolidayTable = (doc, startY, rows, includeTotal) => {
    const contentX = doc.page.margins.left;
    const contentWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const layout = new TableLayout(contentX, contentWidth, COLUMNS.map((c) => c.width));
    const bottomLimit = doc.page.height - doc.page.margins.bottom;
    let y = drawHeaderRow(doc, layout, startY);
    for (const row of rows) {
        const estimatedHeight = row.holidays.length === 0
            ? 26
            : measureHolidayRowHeight(doc, layout, row.holidays);
        if (y + estimatedHeight > bottomLimit) {
            doc.addPage();
            y = doc.page.margins.top;
        }
        y = drawMonthRow(doc, layout, y, row);
    }
    if (includeTotal) {
        const total = rows.reduce((sum, row) => sum + row.holidays.length, 0);
        const mergedWidth = layout.colWidths[2] +
            layout.colWidths[3] +
            layout.colWidths[4] +
            layout.colWidths[5];
        const totalHeight = measureSummaryRowHeight(doc, [
            ['Total Holidays', cellInnerWidth(layout, 0)],
            [`${total} Days`, cellInnerWidth(layout, 1)],
        ]);
        if (y + totalHeight > bottomLimit) {
            doc.addPage();
            y = doc.page.margins.top;
        }
        drawMergedCell(doc, layout.colX[0], y, layout.colWidths[0], totalHeight, 'Total Holidays', {
            bold: true,
        });
        drawMergedCell(doc, layout.colX[1], y, layout.colWidths[1], totalHeight, `${total} Days`, {
            bold: true,
        });
        doc.rect(layout.colX[2], y, mergedWidth, totalHeight).stroke(BORDER_COLOR);
        y += totalHeight;
    }
    return y;
};
const drawFootnotes = (doc, y) => {
    const marginX = doc.page.margins.left;
    const width = doc.page.width - marginX * 2;
    doc
        .font('Helvetica')
        .fontSize(8)
        .fillColor('#555555')
        .text('* Optional holiday.', marginX, y + 12, { width })
        .text('** The date of floating holidays may change based on the lunar calendar.', marginX, y + 24, { width })
        .text('Note: The Company reserves the right to amend the holiday list as and when required.', marginX, y + 36, { width });
    return y + 52;
};
let CalendarPdfService = class CalendarPdfService {
    calendarService;
    constructor(calendarService) {
        this.calendarService = calendarService;
    }
    async generateMonthPdf(year, month) {
        const { holidays } = await this.calendarService.getCombined({ year });
        const monthIndex = month - 1;
        return this.render((doc) => {
            this.drawTitle(doc, `HOLIDAY CALENDAR — ${MONTH_NAMES[monthIndex].toUpperCase()} ${year}`);
            const rows = buildMonthRows(year, holidays, monthIndex);
            const endY = drawHolidayTable(doc, doc.y, rows, false);
            drawFootnotes(doc, endY);
        });
    }
    async generateYearPdf(year) {
        const { holidays } = await this.calendarService.getCombined({ year });
        return this.render((doc) => {
            this.drawTitle(doc, `HOLIDAY CALENDAR ${year}`);
            const rows = buildMonthRows(year, holidays);
            const endY = drawHolidayTable(doc, doc.y, rows, true);
            drawFootnotes(doc, endY);
        });
    }
    drawTitle(doc, subtitle) {
        const marginX = doc.page.margins.left;
        const width = doc.page.width - marginX * 2;
        doc
            .font('Helvetica-Bold')
            .fontSize(16)
            .fillColor(TEXT_COLOR)
            .text(COMPANY_NAME, marginX, doc.page.margins.top, {
            width,
            align: 'center',
        });
        doc
            .fontSize(13)
            .text(subtitle, marginX, doc.y + 2, { width, align: 'center' });
        doc.y += 18;
    }
    render(draw) {
        return new Promise((resolve, reject) => {
            const doc = new pdfkit_1.default({
                margin: 40,
                size: 'A4',
                layout: 'portrait',
            });
            const chunks = [];
            doc.on('data', (chunk) => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);
            draw(doc);
            doc.end();
        });
    }
};
exports.CalendarPdfService = CalendarPdfService;
exports.CalendarPdfService = CalendarPdfService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [calendar_service_1.CalendarService])
], CalendarPdfService);
//# sourceMappingURL=calendar-pdf.service.js.map