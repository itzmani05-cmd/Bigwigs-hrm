"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolveSort = resolveSort;
const common_1 = require("@nestjs/common");
function resolveSort(sortBy, sortOrder, allowed, defaultField) {
    const order = sortOrder === 'desc' ? 'desc' : 'asc';
    if (sortBy === undefined) {
        return { field: defaultField, order };
    }
    if (!allowed.includes(sortBy)) {
        throw new common_1.BadRequestException(`Invalid sortBy "${sortBy}". Allowed values: ${allowed.join(', ')}`);
    }
    return { field: sortBy, order };
}
//# sourceMappingURL=sort.util.js.map