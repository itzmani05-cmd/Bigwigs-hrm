import PDFDocument from 'pdfkit';
import type { PayslipModel, PayslipRow } from './payslip-model';

// The built-in PDF fonts have no ₹ glyph, so amounts are written "Rs. 1,20,000.00".
const inr = (value: number) =>
  `Rs. ${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// BigWigs palette: navy and blue for structure, orange for the one highlight, beige for quiet panels.
const INK = '#263449';
const MUTED = '#64748b';
const RULE = '#e2e5e9';
const BAND = '#e8e3d9'; // warm beige
const STRIPE = '#f6f7f9'; // alternate row shading
const ACCENT = '#172b4d'; // dark navy
const BLUE = '#244a73';
const ORANGE = '#f29a4a';

/**
 * Draws a payslip on A4. It flows onto a second page only when there are an
 * unusually large number of lines; the usual payslip fits on one.
 */
export const renderPayslipPdf = (
  model: PayslipModel,
  options: { compress?: boolean } = {},
): Promise<Buffer> => {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 40,
    compress: options.compress ?? true,
    info: {
      Title: `${model.title} - ${model.employee.name}`,
      Author: model.company.name,
      Subject: model.payslipNumber,
    },
  });
  const chunks: Buffer[] = [];
  const done = new Promise<Buffer>((resolve, reject) => {
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });

  const left = doc.page.margins.left;
  const right = doc.page.width - doc.page.margins.right;
  const width = right - left;
  const bottom = () => doc.page.height - doc.page.margins.bottom - 30;

  const rule = (y: number, color = RULE) =>
    doc
      .moveTo(left, y)
      .lineTo(right, y)
      .lineWidth(0.7)
      .strokeColor(color)
      .stroke();

  // --- header ---------------------------------------------------------------
  // A navy band across the top with an orange stripe under it. The text is
  // laid over it, so it is drawn first.
  const bandHeight = 92;
  doc.rect(0, 0, doc.page.width, bandHeight).fill(ACCENT);
  doc.rect(0, bandHeight, doc.page.width, 4).fill(ORANGE);

  doc.font('Helvetica-Bold').fontSize(17).fillColor('#ffffff');
  doc.text(model.company.name, left, 24, { width: width * 0.58 });
  doc.font('Helvetica').fontSize(8.5).fillColor('#b9c4d6');
  for (const line of model.company.addressLines) {
    doc.text(line, { width: width * 0.58 });
  }
  if (model.company.email) doc.text(model.company.email);
  if (model.company.phone) doc.text(model.company.phone);

  doc.font('Helvetica-Bold').fontSize(19).fillColor('#ffffff');
  doc.text('PAYSLIP', left, 24, { width, align: 'right' });
  doc.font('Helvetica-Bold').fontSize(10).fillColor(ORANGE);
  doc.text(model.title.replace('Payslip for ', ''), { width, align: 'right' });
  doc.font('Helvetica').fontSize(8.5).fillColor('#b9c4d6');
  doc.text(`No. ${model.payslipNumber}`, { width, align: 'right' });
  let y = bandHeight + 4 + 16;
  if (!model.published) {
    doc.font('Helvetica-Bold').fontSize(8.5).fillColor('#b91c1c');
    doc.text('NOT YET PUBLISHED TO EMPLOYEE', left, y, {
      width,
      align: 'right',
    });
    y = doc.y + 8;
  }

  // --- employee and pay details ----------------------------------------------
  const details = (
    rows: Array<[string, string | null]>,
    x: number,
    colWidth: number,
  ) => {
    let rowY = y;
    for (const [label, value] of rows) {
      if (!value) continue;
      doc.font('Helvetica').fontSize(8.5).fillColor(MUTED);
      doc.text(label, x, rowY, { width: 82 });
      doc.font('Helvetica-Bold').fontSize(9).fillColor(INK);
      doc.text(value, x + 84, rowY, { width: colWidth - 84 });
      rowY = Math.max(doc.y, rowY + 13) + 2;
    }
    return rowY;
  };
  const half = (width - 20) / 2;
  const panelTop = y - 8;
  const panelHeight =
    Math.max(
      [
        model.employee.name,
        model.employee.code,
        model.employee.designation,
        model.employee.department,
        model.employee.joiningDate,
      ].filter(Boolean).length,
      [
        true,
        true,
        true,
        !!model.days.lop,
        !!model.employee.pan,
        !!model.employee.bank,
      ].filter(Boolean).length,
    ) *
      17 +
    8;
  doc.roundedRect(left, panelTop, width, panelHeight, 6).fill('#f5f3ee');
  doc.rect(left, panelTop, 3, panelHeight).fill(ORANGE);
  y += 2;
  const leftEnd = details(
    [
      ['Employee', model.employee.name],
      ['Employee ID', model.employee.code],
      ['Designation', model.employee.designation],
      ['Department', model.employee.department],
      ['Date of joining', model.employee.joiningDate],
    ],
    left + 14,
    half - 8,
  );
  const rightEnd = details(
    [
      ['Pay period', `${model.period.start} - ${model.period.end}`],
      ['Pay date', model.period.payDate],
      ['Days paid', `${model.days.paid} of ${model.days.calendar}`],
      ['Loss of pay', model.days.lop ? `${model.days.lop} day(s)` : null],
      ['PAN', model.employee.pan],
      ['Bank', model.employee.bank],
    ],
    left + half + 20,
    half - 8,
  );
  y = Math.max(leftEnd, rightEnd, panelTop + panelHeight) + 14;

  // --- earnings | deductions --------------------------------------------------
  const colWidth = (width - 16) / 2;
  const rightColX = left + colWidth + 16;
  const header = () => {
    doc.rect(left, y, colWidth, 20).fill(BLUE);
    doc.rect(rightColX, y, colWidth, 20).fill(BLUE);
    doc.font('Helvetica-Bold').fontSize(9).fillColor('#ffffff');
    doc.text('EARNINGS', left + 6, y + 6, { width: colWidth - 90 });
    doc.text('AMOUNT', left, y + 6, { width: colWidth - 6, align: 'right' });
    doc.text('DEDUCTIONS', rightColX + 6, y + 6, { width: colWidth - 90 });
    doc.text('AMOUNT', rightColX, y + 6, {
      width: colWidth - 6,
      align: 'right',
    });
    y += 26;
  };
  const cell = (row: PayslipRow | undefined, x: number, rowY: number) => {
    if (!row) return 0;
    doc.font('Helvetica').fontSize(9).fillColor(INK);
    doc.text(row.label, x + 6, rowY, { width: colWidth - 96 });
    const labelHeight = doc.heightOfString(row.label, { width: colWidth - 96 });
    doc.text(inr(row.amount), x, rowY, { width: colWidth - 6, align: 'right' });
    return labelHeight;
  };

  header();
  const count = Math.max(model.earnings.length, model.deductions.length, 1);
  for (let i = 0; i < count; i += 1) {
    if (y > bottom() - 150) {
      doc.addPage();
      y = doc.page.margins.top;
      header();
    }
    const rowHeight = Math.max(
      model.earnings[i]
        ? doc.heightOfString(model.earnings[i].label, { width: colWidth - 96 })
        : 0,
      model.deductions[i]
        ? doc.heightOfString(model.deductions[i].label, {
            width: colWidth - 96,
          })
        : 0,
      11,
    );
    if (i % 2 === 0) {
      doc.rect(left, y - 4, colWidth, rowHeight + 10).fill(STRIPE);
      doc.rect(rightColX, y - 4, colWidth, rowHeight + 10).fill(STRIPE);
    }
    cell(model.earnings[i], left, y);
    cell(model.deductions[i], rightColX, y);
    y += rowHeight + 6;
  }
  if (model.earnings.length === 0 && model.deductions.length === 0) {
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(MUTED)
      .text('No lines', left + 6, y - 17);
  }

  // totals
  rule(y - 2, BLUE);
  doc.rect(left, y, colWidth, 22).fill(BAND);
  doc.rect(rightColX, y, colWidth, 22).fill(BAND);
  y += 6;
  doc.font('Helvetica-Bold').fontSize(9.5).fillColor(INK);
  doc.text('Total earnings', left + 6, y, { width: colWidth - 96 });
  doc.text(inr(model.totalEarnings), left, y, {
    width: colWidth - 6,
    align: 'right',
  });
  doc.text('Total deductions', rightColX + 6, y, { width: colWidth - 96 });
  doc.text(inr(model.totalDeductions), rightColX, y, {
    width: colWidth - 6,
    align: 'right',
  });
  y += 28;

  // --- net pay -----------------------------------------------------------------
  if (y > bottom() - 100) {
    doc.addPage();
    y = doc.page.margins.top;
  }
  doc.roundedRect(left, y, width, 52, 6).fill(ACCENT);
  doc.rect(left, y, 5, 52).fill(ORANGE);
  doc.font('Helvetica-Bold').fontSize(9).fillColor(ORANGE);
  doc.text('NET PAY', left + 18, y + 9);
  doc.font('Helvetica-Bold').fontSize(17).fillColor('#ffffff');
  doc.text(inr(model.netPay), left + 18, y + 21);
  doc.font('Helvetica-Oblique').fontSize(8.5).fillColor('#e2e8f0');
  doc.text(model.netPayInWords, left + width * 0.45, y + 12, {
    width: width * 0.55 - 12,
    align: 'right',
  });
  y += 52 + 16;

  // --- year to date --------------------------------------------------------------
  if (model.ytd) {
    if (y > bottom() - 60) {
      doc.addPage();
      y = doc.page.margins.top;
    }
    doc.font('Helvetica-Bold').fontSize(9).fillColor(BLUE);
    doc.text(`Year to date  (${model.ytd.label})`, left, y);
    y += 14;
    const cells: Array<[string, number]> = [
      ['Total earnings', model.ytd.earnings],
      ['Total deductions', model.ytd.deductions],
      ['Income tax (TDS)', model.ytd.tds],
      ['Net pay', model.ytd.net],
    ];
    const cellWidth = width / cells.length;
    cells.forEach(([label, value], index) => {
      const x = left + index * cellWidth;
      doc
        .font('Helvetica')
        .fontSize(8)
        .fillColor(MUTED)
        .text(label, x, y, { width: cellWidth - 8 });
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor(INK)
        .text(inr(value), x, y + 11, { width: cellWidth - 8 });
    });
    y += 36;
  }

  // --- employer contributions -----------------------------------------------------
  if (model.employerContributions.length > 0) {
    if (y > bottom() - 30) {
      doc.addPage();
      y = doc.page.margins.top;
    }
    rule(y - 4);
    doc.font('Helvetica').fontSize(8).fillColor(MUTED);
    doc.text(
      `Employer contributions (paid by the company, not deducted from your pay): ${model.employerContributions
        .map((row) => `${row.label} ${inr(row.amount)}`)
        .join(', ')}`,
      left,
      y + 2,
      { width },
    );
    y = doc.y + 8;
  }

  // --- footer ---------------------------------------------------------------------
  rule(doc.page.height - doc.page.margins.bottom - 30);
  doc.font('Helvetica').fontSize(7.5).fillColor(MUTED);
  doc.text(
    'This is a computer-generated payslip and does not require a signature.',
    left,
    // Inside the bottom margin, or pdfkit starts a new page for it.
    doc.page.height - doc.page.margins.bottom - 22,
    { width, align: 'center', lineBreak: false },
  );

  doc.end();
  return done;
};
