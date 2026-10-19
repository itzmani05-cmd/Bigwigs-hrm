import { inflateSync } from 'zlib';

/**
 * Reads the printed text back out of a PDF that pdfkit wrote WITHOUT
 * compression (`compress: false`): each text line is a `[<hex> kern <hex>] TJ`
 * array, so the hex pieces of one array are joined into one line.
 */
export const pdfText = (pdf: Buffer | string): string => {
  const source = typeof pdf === 'string' ? pdf : pdf.toString('latin1');
  const lines: string[] = [];
  for (const match of source.matchAll(
    /\[((?:<[0-9a-fA-F]*>|[-\d.\s])*)\]\s*TJ/g,
  )) {
    const pieces = [...match[1].matchAll(/<([0-9a-fA-F]*)>/g)].map((hex) =>
      Buffer.from(hex[1], 'hex').toString('latin1'),
    );
    lines.push(pieces.join(''));
  }
  return lines.join('\n');
};

/** Number of pages in an uncompressed pdfkit file. */
export const pdfPageCount = (pdf: Buffer | string): number =>
  (
    (typeof pdf === 'string' ? pdf : pdf.toString('latin1')).match(
      /\/Type \/Page$/gm,
    ) ?? []
  ).length;

/**
 * The printed text of a normal (compressed) PDF: inflates each content stream,
 * then reads the text out of it. Works for files pdfkit wrote.
 */
export const pdfTextOf = (pdf: Buffer): string => {
  const source = pdf.toString('latin1');
  const decoded: string[] = [];
  for (const match of source.matchAll(/stream\r?\n([\s\S]*?)\r?\nendstream/g)) {
    try {
      decoded.push(
        inflateSync(Buffer.from(match[1], 'latin1')).toString('latin1'),
      );
    } catch {
      // Not a compressed content stream (fonts, images): nothing to read.
    }
  }
  return pdfText(decoded.join('\n'));
};
