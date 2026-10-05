"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var InvoicePdfService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvoicePdfService = void 0;
const common_1 = require("@nestjs/common");
const pdfkit_1 = __importDefault(require("pdfkit"));
const inr = (value) => `Rs. ${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const displayDate = (key) => {
    const [year, month, day] = key.split('-').map(Number);
    return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    });
};
const STATUS_LABEL = {
    DRAFT: 'DRAFT',
    SENT: 'UNPAID',
    PARTIALLY_PAID: 'PARTIALLY PAID',
    PAID: 'PAID',
    OVERDUE: 'OVERDUE',
    CANCELLED: 'CANCELLED',
};
const seller = () => ({
    name: process.env.COMPANY_NAME ?? 'BigWigs',
    addressLines: (process.env.COMPANY_ADDRESS ?? '')
        .split('|')
        .map((line) => line.trim())
        .filter(Boolean),
    gstin: process.env.COMPANY_GSTIN,
    email: process.env.COMPANY_EMAIL,
    phone: process.env.COMPANY_PHONE,
});
let InvoicePdfService = InvoicePdfService_1 = class InvoicePdfService {
    logger = new common_1.Logger(InvoicePdfService_1.name);
    onModuleInit() {
        const company = seller();
        const missing = [
            company.addressLines.length === 0 && 'COMPANY_ADDRESS',
            !company.gstin && 'COMPANY_GSTIN',
        ].filter(Boolean);
        if (missing.length > 0) {
            this.logger.warn(`Invoice PDFs will not show the company's ${missing.join(' and ')}. Set them in the server environment.`);
        }
    }
    render(invoice) {
        const doc = new pdfkit_1.default({ size: 'A4', margin: 48 });
        const chunks = [];
        const done = new Promise((resolve, reject) => {
            doc.on('data', (chunk) => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));
            doc.on('error', reject);
        });
        const left = doc.page.margins.left;
        const right = doc.page.width - doc.page.margins.right;
        const width = right - left;
        const company = seller();
        doc.font('Helvetica-Bold').fontSize(18).text(company.name, left, 48);
        doc.font('Helvetica').fontSize(9).fillColor('#444');
        for (const line of company.addressLines)
            doc.text(line);
        if (company.gstin)
            doc.text(`GSTIN: ${company.gstin}`);
        if (company.email)
            doc.text(company.email);
        if (company.phone)
            doc.text(company.phone);
        const headerBottom = doc.y;
        doc.fillColor('#000').font('Helvetica-Bold').fontSize(20);
        doc.text('TAX INVOICE', left, 48, { width, align: 'right' });
        doc.font('Helvetica').fontSize(10);
        doc.text(invoice.invoiceNo, { width, align: 'right' });
        doc.text(`Invoice Date: ${displayDate(invoice.invoiceDate)}`, {
            width,
            align: 'right',
        });
        doc.text(`Due Date: ${displayDate(invoice.dueDate)}`, {
            width,
            align: 'right',
        });
        doc
            .font('Helvetica-Bold')
            .text(STATUS_LABEL[invoice.status] ?? invoice.status, {
            width,
            align: 'right',
        });
        let y = Math.max(headerBottom, doc.y) + 24;
        doc
            .moveTo(left, y - 10)
            .lineTo(right, y - 10)
            .strokeColor('#ddd')
            .stroke();
        doc
            .font('Helvetica-Bold')
            .fontSize(10)
            .fillColor('#666')
            .text('BILL TO', left, y);
        doc.fillColor('#000').fontSize(11).text(invoice.client.name);
        doc.font('Helvetica').fontSize(9).fillColor('#444');
        for (const line of invoice.client.billingAddressLines)
            doc.text(line);
        if (invoice.client.gstin)
            doc.text(`GSTIN: ${invoice.client.gstin}`);
        if (invoice.client.email)
            doc.text(invoice.client.email);
        if (invoice.client.phone)
            doc.text(invoice.client.phone);
        y = doc.y + 20;
        const cols = [
            { label: '#', width: 22, align: 'left' },
            { label: 'Description', width: 190, align: 'left' },
            { label: 'Qty', width: 40, align: 'right' },
            { label: 'Rate', width: 72, align: 'right' },
            { label: 'Discount', width: 58, align: 'right' },
            { label: 'Tax %', width: 40, align: 'right' },
            { label: 'Amount', width: width - 422, align: 'right' },
        ];
        const drawRow = (cells, rowY, bold = false) => {
            doc
                .font(bold ? 'Helvetica-Bold' : 'Helvetica')
                .fontSize(9)
                .fillColor('#000');
            let x = left;
            let height = 0;
            cells.forEach((cell, index) => {
                const col = cols[index];
                doc.text(cell, x + 2, rowY, { width: col.width - 4, align: col.align });
                height = Math.max(height, doc.heightOfString(cell, { width: col.width - 4 }));
                x += col.width;
            });
            return rowY + height + 8;
        };
        doc.rect(left, y - 4, width, 18).fill('#f2f4f7');
        y = drawRow(cols.map((col) => col.label), y, true);
        invoice.items.forEach((item, index) => {
            const description = item.project
                ? `${item.description}\n${item.project.name}`
                : item.description;
            if (y > doc.page.height - 200) {
                doc.addPage();
                y = doc.page.margins.top;
            }
            y = drawRow([
                String(index + 1),
                description,
                String(item.quantity),
                inr(item.unitRate),
                item.discount ? inr(item.discount) : '-',
                `${item.taxRate}%`,
                inr(item.lineTotal),
            ], y);
            doc
                .moveTo(left, y - 4)
                .lineTo(right, y - 4)
                .strokeColor('#eee')
                .stroke();
        });
        y += 8;
        const labelX = right - 230;
        const totalRow = (label, value, bold = false) => {
            doc
                .font(bold ? 'Helvetica-Bold' : 'Helvetica')
                .fontSize(bold ? 11 : 10)
                .fillColor('#000');
            doc.text(label, labelX, y, { width: 120 });
            doc.text(value, labelX + 120, y, { width: 110, align: 'right' });
            y += bold ? 18 : 15;
        };
        totalRow('Subtotal', inr(invoice.subtotal));
        if (invoice.discountTotal)
            totalRow('Discount', `- ${inr(invoice.discountTotal)}`);
        totalRow(invoice.taxRate !== null ? `GST (${invoice.taxRate}%)` : 'GST', inr(invoice.taxTotal));
        doc.moveTo(labelX, y).lineTo(right, y).strokeColor('#ccc').stroke();
        y += 6;
        totalRow('Total', inr(invoice.grandTotal), true);
        if (invoice.amountPaid)
            totalRow('Amount Paid', inr(invoice.amountPaid));
        totalRow('Balance Due', inr(invoice.balanceDue), true);
        y += 16;
        for (const [title, body] of [
            ['Notes', invoice.notes],
            ['Terms & Conditions', invoice.terms],
        ]) {
            if (!body)
                continue;
            doc.font('Helvetica-Bold').fontSize(10).text(title, left, y);
            doc.font('Helvetica').fontSize(9).fillColor('#444').text(body, { width });
            doc.fillColor('#000');
            y = doc.y + 12;
        }
        doc
            .fontSize(8)
            .fillColor('#888')
            .text('This is a computer-generated invoice.', left, doc.page.height - 60, {
            width,
            align: 'center',
        });
        doc.end();
        return done;
    }
};
exports.InvoicePdfService = InvoicePdfService;
exports.InvoicePdfService = InvoicePdfService = InvoicePdfService_1 = __decorate([
    (0, common_1.Injectable)()
], InvoicePdfService);
//# sourceMappingURL=invoice-pdf.service.js.map