export interface CsvColumn<T> {
    header: string;
    value: (row: T) => string | number | boolean | null | undefined;
}
export declare function toCsv<T>(rows: T[], columns: CsvColumn<T>[]): string;
