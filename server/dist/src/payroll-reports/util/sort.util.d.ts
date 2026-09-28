export declare function resolveSort<T extends string>(sortBy: string | undefined, sortOrder: 'asc' | 'desc' | undefined, allowed: readonly T[], defaultField: T): {
    field: T;
    order: 'asc' | 'desc';
};
