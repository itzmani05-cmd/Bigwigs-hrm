"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rethrowIfInUse = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("../../generated/prisma/client");
const rethrowIfInUse = (error, label) => {
    if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003') {
        throw new common_1.ConflictException(`This ${label} is still in use. Deactivate it instead of deleting it.`);
    }
    throw error;
};
exports.rethrowIfInUse = rethrowIfInUse;
//# sourceMappingURL=prisma-errors.js.map