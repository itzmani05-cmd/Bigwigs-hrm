import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import { displayDate, type LetterContent } from './letter-content';

export interface LetterMeta {
  referenceNo: string;
  issuedAt: Date;
}

/**
 * Letterhead details come from env like the invoice PDF: COMPANY_NAME,
 * COMPANY_ADDRESS (lines separated by "|"), COMPANY_EMAIL, COMPANY_PHONE, and
 * HR_SIGNATORY for the name printed under "Authorised Signatory".
 */
const letterhead = () => ({
  name: process.env.COMPANY_NAME ?? 'BigWigs',
  addressLines: (process.env.COMPANY_ADDRESS ?? '')
    .split('|')
    .map((line) => line.trim())
    .filter(Boolean),
  email: process.env.COMPANY_EMAIL,
  phone: process.env.COMPANY_PHONE,
  signatory: process.env.HR_SIGNATORY,
});

@Injectable()
export class ExitLetterPdfService {
  render(content: LetterContent, meta: LetterMeta): Promise<Buffer> {
    const doc = new PDFDocument({ size: 'A4', margin: 64 });
    const chunks: Buffer[] = [];
    const done = new Promise<Buffer>((resolve, reject) => {
      doc.on('data', (chunk: Buffer) => chunks.push(chunk));
      doc.on('end', () => resolve(Buffer.concat(chunks)));
      doc.on('error', reject);
    });

    const left = doc.page.margins.left;
    const right = doc.page.width - doc.page.margins.right;
    const width = right - left;
    const company = letterhead();

    doc
      .font('Helvetica-Bold')
      .fontSize(18)
      .fillColor('#000')
      .text(company.name, left, 56);
    doc.font('Helvetica').fontSize(9).fillColor('#444');
    for (const line of company.addressLines) doc.text(line);
    const contact = [company.email, company.phone]
      .filter(Boolean)
      .join('  |  ');
    if (contact) doc.text(contact);
    const ruleY = doc.y + 10;
    doc.moveTo(left, ruleY).lineTo(right, ruleY).strokeColor('#bbb').stroke();

    doc.fillColor('#000').font('Helvetica').fontSize(10);
    doc.text(`Ref: ${meta.referenceNo}`, left, ruleY + 18, {
      width,
      align: 'left',
    });
    doc.text(`Date: ${displayDate(meta.issuedAt)}`, left, ruleY + 18, {
      width,
      align: 'right',
    });

    doc.moveDown(2.5);
    doc
      .font('Helvetica-Bold')
      .fontSize(14)
      .text(content.title.toUpperCase(), left, doc.y, {
        width,
        align: 'center',
        underline: true,
      });

    doc.moveDown(1.5);
    doc
      .font('Helvetica')
      .fontSize(11)
      .text(content.salutation, left, doc.y, { width });
    doc.moveDown(0.8);
    doc.font('Helvetica-Bold').text(`Subject: ${content.subject}`, { width });
    doc.moveDown(0.8);
    doc.font('Helvetica').fontSize(11);
    for (const paragraph of content.paragraphs) {
      doc.text(paragraph, { width, align: 'justify', lineGap: 3 });
      doc.moveDown(0.8);
    }

    doc.moveDown(2);
    doc.text('Yours sincerely,', { width });
    doc.moveDown(0.3);
    doc.font('Helvetica-Bold').text(`For ${company.name}`, { width });
    doc.moveDown(3);
    doc.font('Helvetica').text(company.signatory ?? '', { width });
    doc.text('Authorised Signatory, Human Resources', { width });

    doc.end();
    return done;
  }
}
