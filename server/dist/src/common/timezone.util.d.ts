export declare const DEFAULT_COMPANY_TIMEZONE = "Asia/Kolkata";
export declare function getCompanyTimeZone(): string;
export declare function toDateKey(instant: Date, timeZone: string): string;
export declare function combineDateAndTimeInZone(dateKey: string, time: Date, timeZone: string): Date;
