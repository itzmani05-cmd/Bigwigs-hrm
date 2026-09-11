import { CreateBoardGroupDto } from './create-board-group.dto';
declare const UpdateBoardGroupDto_base: import("@nestjs/common").Type<Partial<CreateBoardGroupDto>>;
export declare class UpdateBoardGroupDto extends UpdateBoardGroupDto_base {
    isDone?: boolean;
}
export {};
