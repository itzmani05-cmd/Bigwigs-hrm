"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decimalToNumber = decimalToNumber;
exports.nullableDecimalToNumber = nullableDecimalToNumber;
function decimalToNumber(value) {
    if (value === null || value === undefined) {
        return 0;
    }
    return typeof value === 'number' ? value : value.toNumber();
}
function nullableDecimalToNumber(value) {
    if (value === null || value === undefined) {
        return null;
    }
    return typeof value === 'number' ? value : value.toNumber();
}
//# sourceMappingURL=decimal.util.js.map