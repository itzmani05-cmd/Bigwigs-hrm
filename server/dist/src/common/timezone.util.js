"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_COMPANY_TIMEZONE = void 0;
exports.getCompanyTimeZone = getCompanyTimeZone;
exports.toDateKey = toDateKey;
exports.combineDateAndTimeInZone = combineDateAndTimeInZone;
exports.DEFAULT_COMPANY_TIMEZONE = 'Asia/Kolkata';
function getCompanyTimeZone() {
    return process.env.COMPANY_TIMEZONE ?? exports.DEFAULT_COMPANY_TIMEZONE;
}
function toDateKey(instant, timeZone) {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    }).format(instant);
}
function getTimeZoneOffsetMs(timeZone, instant) {
    const parts = new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour12: false,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    }).formatToParts(instant);
    const lookup = {};
    for (const part of parts) {
        if (part.type !== 'literal') {
            lookup[part.type] = part.value;
        }
    }
    const asUtc = Date.UTC(Number(lookup.year), Number(lookup.month) - 1, Number(lookup.day), Number(lookup.hour) % 24, Number(lookup.minute), Number(lookup.second));
    return asUtc - instant.getTime();
}
function combineDateAndTimeInZone(dateKey, time, timeZone) {
    const [year, month, day] = dateKey.split('-').map(Number);
    const hours = time.getUTCHours();
    const minutes = time.getUTCMinutes();
    const seconds = time.getUTCSeconds();
    const naiveUtc = new Date(Date.UTC(year, month - 1, day, hours, minutes, seconds));
    const offsetMs = getTimeZoneOffsetMs(timeZone, naiveUtc);
    return new Date(naiveUtc.getTime() - offsetMs);
}
//# sourceMappingURL=timezone.util.js.map