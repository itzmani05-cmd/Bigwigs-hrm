"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toCsv = toCsv;
function toCsvField(value) {
    if (value === null || value === undefined) {
        return '';
    }
    const text = String(value);
    if (/[",\n\r]/.test(text)) {
        return `"${text.replace(/"/g, '""')}"`;
    }
    return text;
}
function toCsv(rows, columns) {
    const header = columns.map((column) => toCsvField(column.header)).join(',');
    const lines = rows.map((row) => columns.map((column) => toCsvField(column.value(row))).join(','));
    return [header, ...lines].join('\r\n');
}
//# sourceMappingURL=csv.util.js.map