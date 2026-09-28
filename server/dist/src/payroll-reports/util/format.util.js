"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatInrCurrency = formatInrCurrency;
exports.formatDateOnly = formatDateOnly;
exports.reportFileName = reportFileName;
function formatInrCurrency(value) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 2,
    }).format(value);
}
function formatDateOnly(value) {
    if (!value) {
        return '';
    }
    const date = typeof value === 'string' ? new Date(value) : value;
    return date.toISOString().slice(0, 10);
}
function reportFileName(reportId, format) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    return `${reportId}-${timestamp}.${format}`;
}
//# sourceMappingURL=format.util.js.map