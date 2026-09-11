import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LeaveTypeModel = runtime.Types.Result.DefaultSelection<Prisma.$LeaveTypePayload>;
export type AggregateLeaveType = {
    _count: LeaveTypeCountAggregateOutputType | null;
    _avg: LeaveTypeAvgAggregateOutputType | null;
    _sum: LeaveTypeSumAggregateOutputType | null;
    _min: LeaveTypeMinAggregateOutputType | null;
    _max: LeaveTypeMaxAggregateOutputType | null;
};
export type LeaveTypeAvgAggregateOutputType = {
    defaultDaysPerYear: runtime.Decimal | null;
};
export type LeaveTypeSumAggregateOutputType = {
    defaultDaysPerYear: runtime.Decimal | null;
};
export type LeaveTypeMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    defaultDaysPerYear: runtime.Decimal | null;
    isPaid: boolean | null;
    allowHalfDay: boolean | null;
    requiresAttachment: boolean | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type LeaveTypeMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    defaultDaysPerYear: runtime.Decimal | null;
    isPaid: boolean | null;
    allowHalfDay: boolean | null;
    requiresAttachment: boolean | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type LeaveTypeCountAggregateOutputType = {
    id: number;
    name: number;
    code: number;
    description: number;
    defaultDaysPerYear: number;
    isPaid: number;
    allowHalfDay: number;
    requiresAttachment: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type LeaveTypeAvgAggregateInputType = {
    defaultDaysPerYear?: true;
};
export type LeaveTypeSumAggregateInputType = {
    defaultDaysPerYear?: true;
};
export type LeaveTypeMinAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    defaultDaysPerYear?: true;
    isPaid?: true;
    allowHalfDay?: true;
    requiresAttachment?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type LeaveTypeMaxAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    defaultDaysPerYear?: true;
    isPaid?: true;
    allowHalfDay?: true;
    requiresAttachment?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type LeaveTypeCountAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    defaultDaysPerYear?: true;
    isPaid?: true;
    allowHalfDay?: true;
    requiresAttachment?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type LeaveTypeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveTypeWhereInput;
    orderBy?: Prisma.LeaveTypeOrderByWithRelationInput | Prisma.LeaveTypeOrderByWithRelationInput[];
    cursor?: Prisma.LeaveTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LeaveTypeCountAggregateInputType;
    _avg?: LeaveTypeAvgAggregateInputType;
    _sum?: LeaveTypeSumAggregateInputType;
    _min?: LeaveTypeMinAggregateInputType;
    _max?: LeaveTypeMaxAggregateInputType;
};
export type GetLeaveTypeAggregateType<T extends LeaveTypeAggregateArgs> = {
    [P in keyof T & keyof AggregateLeaveType]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLeaveType[P]> : Prisma.GetScalarType<T[P], AggregateLeaveType[P]>;
};
export type LeaveTypeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveTypeWhereInput;
    orderBy?: Prisma.LeaveTypeOrderByWithAggregationInput | Prisma.LeaveTypeOrderByWithAggregationInput[];
    by: Prisma.LeaveTypeScalarFieldEnum[] | Prisma.LeaveTypeScalarFieldEnum;
    having?: Prisma.LeaveTypeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LeaveTypeCountAggregateInputType | true;
    _avg?: LeaveTypeAvgAggregateInputType;
    _sum?: LeaveTypeSumAggregateInputType;
    _min?: LeaveTypeMinAggregateInputType;
    _max?: LeaveTypeMaxAggregateInputType;
};
export type LeaveTypeGroupByOutputType = {
    id: string;
    name: string;
    code: string;
    description: string | null;
    defaultDaysPerYear: runtime.Decimal;
    isPaid: boolean;
    allowHalfDay: boolean;
    requiresAttachment: boolean;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: LeaveTypeCountAggregateOutputType | null;
    _avg: LeaveTypeAvgAggregateOutputType | null;
    _sum: LeaveTypeSumAggregateOutputType | null;
    _min: LeaveTypeMinAggregateOutputType | null;
    _max: LeaveTypeMaxAggregateOutputType | null;
};
export type GetLeaveTypeGroupByPayload<T extends LeaveTypeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LeaveTypeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LeaveTypeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LeaveTypeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LeaveTypeGroupByOutputType[P]>;
}>>;
export type LeaveTypeWhereInput = {
    AND?: Prisma.LeaveTypeWhereInput | Prisma.LeaveTypeWhereInput[];
    OR?: Prisma.LeaveTypeWhereInput[];
    NOT?: Prisma.LeaveTypeWhereInput | Prisma.LeaveTypeWhereInput[];
    id?: Prisma.UuidFilter<"LeaveType"> | string;
    name?: Prisma.StringFilter<"LeaveType"> | string;
    code?: Prisma.StringFilter<"LeaveType"> | string;
    description?: Prisma.StringNullableFilter<"LeaveType"> | string | null;
    defaultDaysPerYear?: Prisma.DecimalFilter<"LeaveType"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFilter<"LeaveType"> | boolean;
    allowHalfDay?: Prisma.BoolFilter<"LeaveType"> | boolean;
    requiresAttachment?: Prisma.BoolFilter<"LeaveType"> | boolean;
    isActive?: Prisma.BoolFilter<"LeaveType"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LeaveType"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LeaveType"> | Date | string;
    leaveBalances?: Prisma.LeaveBalanceListRelationFilter;
    leaveRequests?: Prisma.LeaveRequestListRelationFilter;
};
export type LeaveTypeOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    defaultDaysPerYear?: Prisma.SortOrder;
    isPaid?: Prisma.SortOrder;
    allowHalfDay?: Prisma.SortOrder;
    requiresAttachment?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    leaveBalances?: Prisma.LeaveBalanceOrderByRelationAggregateInput;
    leaveRequests?: Prisma.LeaveRequestOrderByRelationAggregateInput;
};
export type LeaveTypeWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.LeaveTypeWhereInput | Prisma.LeaveTypeWhereInput[];
    OR?: Prisma.LeaveTypeWhereInput[];
    NOT?: Prisma.LeaveTypeWhereInput | Prisma.LeaveTypeWhereInput[];
    name?: Prisma.StringFilter<"LeaveType"> | string;
    description?: Prisma.StringNullableFilter<"LeaveType"> | string | null;
    defaultDaysPerYear?: Prisma.DecimalFilter<"LeaveType"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFilter<"LeaveType"> | boolean;
    allowHalfDay?: Prisma.BoolFilter<"LeaveType"> | boolean;
    requiresAttachment?: Prisma.BoolFilter<"LeaveType"> | boolean;
    isActive?: Prisma.BoolFilter<"LeaveType"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LeaveType"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LeaveType"> | Date | string;
    leaveBalances?: Prisma.LeaveBalanceListRelationFilter;
    leaveRequests?: Prisma.LeaveRequestListRelationFilter;
}, "id" | "code">;
export type LeaveTypeOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    defaultDaysPerYear?: Prisma.SortOrder;
    isPaid?: Prisma.SortOrder;
    allowHalfDay?: Prisma.SortOrder;
    requiresAttachment?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.LeaveTypeCountOrderByAggregateInput;
    _avg?: Prisma.LeaveTypeAvgOrderByAggregateInput;
    _max?: Prisma.LeaveTypeMaxOrderByAggregateInput;
    _min?: Prisma.LeaveTypeMinOrderByAggregateInput;
    _sum?: Prisma.LeaveTypeSumOrderByAggregateInput;
};
export type LeaveTypeScalarWhereWithAggregatesInput = {
    AND?: Prisma.LeaveTypeScalarWhereWithAggregatesInput | Prisma.LeaveTypeScalarWhereWithAggregatesInput[];
    OR?: Prisma.LeaveTypeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LeaveTypeScalarWhereWithAggregatesInput | Prisma.LeaveTypeScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"LeaveType"> | string;
    name?: Prisma.StringWithAggregatesFilter<"LeaveType"> | string;
    code?: Prisma.StringWithAggregatesFilter<"LeaveType"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"LeaveType"> | string | null;
    defaultDaysPerYear?: Prisma.DecimalWithAggregatesFilter<"LeaveType"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolWithAggregatesFilter<"LeaveType"> | boolean;
    allowHalfDay?: Prisma.BoolWithAggregatesFilter<"LeaveType"> | boolean;
    requiresAttachment?: Prisma.BoolWithAggregatesFilter<"LeaveType"> | boolean;
    isActive?: Prisma.BoolWithAggregatesFilter<"LeaveType"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LeaveType"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"LeaveType"> | Date | string;
};
export type LeaveTypeCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    defaultDaysPerYear?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveBalances?: Prisma.LeaveBalanceCreateNestedManyWithoutLeaveTypeInput;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutLeaveTypeInput;
};
export type LeaveTypeUncheckedCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    defaultDaysPerYear?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveBalances?: Prisma.LeaveBalanceUncheckedCreateNestedManyWithoutLeaveTypeInput;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutLeaveTypeInput;
};
export type LeaveTypeUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    defaultDaysPerYear?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    allowHalfDay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresAttachment?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveBalances?: Prisma.LeaveBalanceUpdateManyWithoutLeaveTypeNestedInput;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutLeaveTypeNestedInput;
};
export type LeaveTypeUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    defaultDaysPerYear?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    allowHalfDay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresAttachment?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveBalances?: Prisma.LeaveBalanceUncheckedUpdateManyWithoutLeaveTypeNestedInput;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutLeaveTypeNestedInput;
};
export type LeaveTypeCreateManyInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    defaultDaysPerYear?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveTypeUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    defaultDaysPerYear?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    allowHalfDay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresAttachment?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveTypeUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    defaultDaysPerYear?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    allowHalfDay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresAttachment?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveTypeCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    defaultDaysPerYear?: Prisma.SortOrder;
    isPaid?: Prisma.SortOrder;
    allowHalfDay?: Prisma.SortOrder;
    requiresAttachment?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveTypeAvgOrderByAggregateInput = {
    defaultDaysPerYear?: Prisma.SortOrder;
};
export type LeaveTypeMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    defaultDaysPerYear?: Prisma.SortOrder;
    isPaid?: Prisma.SortOrder;
    allowHalfDay?: Prisma.SortOrder;
    requiresAttachment?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveTypeMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    defaultDaysPerYear?: Prisma.SortOrder;
    isPaid?: Prisma.SortOrder;
    allowHalfDay?: Prisma.SortOrder;
    requiresAttachment?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveTypeSumOrderByAggregateInput = {
    defaultDaysPerYear?: Prisma.SortOrder;
};
export type LeaveTypeScalarRelationFilter = {
    is?: Prisma.LeaveTypeWhereInput;
    isNot?: Prisma.LeaveTypeWhereInput;
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type LeaveTypeCreateNestedOneWithoutLeaveBalancesInput = {
    create?: Prisma.XOR<Prisma.LeaveTypeCreateWithoutLeaveBalancesInput, Prisma.LeaveTypeUncheckedCreateWithoutLeaveBalancesInput>;
    connectOrCreate?: Prisma.LeaveTypeCreateOrConnectWithoutLeaveBalancesInput;
    connect?: Prisma.LeaveTypeWhereUniqueInput;
};
export type LeaveTypeUpdateOneRequiredWithoutLeaveBalancesNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveTypeCreateWithoutLeaveBalancesInput, Prisma.LeaveTypeUncheckedCreateWithoutLeaveBalancesInput>;
    connectOrCreate?: Prisma.LeaveTypeCreateOrConnectWithoutLeaveBalancesInput;
    upsert?: Prisma.LeaveTypeUpsertWithoutLeaveBalancesInput;
    connect?: Prisma.LeaveTypeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LeaveTypeUpdateToOneWithWhereWithoutLeaveBalancesInput, Prisma.LeaveTypeUpdateWithoutLeaveBalancesInput>, Prisma.LeaveTypeUncheckedUpdateWithoutLeaveBalancesInput>;
};
export type LeaveTypeCreateNestedOneWithoutLeaveRequestsInput = {
    create?: Prisma.XOR<Prisma.LeaveTypeCreateWithoutLeaveRequestsInput, Prisma.LeaveTypeUncheckedCreateWithoutLeaveRequestsInput>;
    connectOrCreate?: Prisma.LeaveTypeCreateOrConnectWithoutLeaveRequestsInput;
    connect?: Prisma.LeaveTypeWhereUniqueInput;
};
export type LeaveTypeUpdateOneRequiredWithoutLeaveRequestsNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveTypeCreateWithoutLeaveRequestsInput, Prisma.LeaveTypeUncheckedCreateWithoutLeaveRequestsInput>;
    connectOrCreate?: Prisma.LeaveTypeCreateOrConnectWithoutLeaveRequestsInput;
    upsert?: Prisma.LeaveTypeUpsertWithoutLeaveRequestsInput;
    connect?: Prisma.LeaveTypeWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LeaveTypeUpdateToOneWithWhereWithoutLeaveRequestsInput, Prisma.LeaveTypeUpdateWithoutLeaveRequestsInput>, Prisma.LeaveTypeUncheckedUpdateWithoutLeaveRequestsInput>;
};
export type LeaveTypeCreateWithoutLeaveBalancesInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    defaultDaysPerYear?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutLeaveTypeInput;
};
export type LeaveTypeUncheckedCreateWithoutLeaveBalancesInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    defaultDaysPerYear?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutLeaveTypeInput;
};
export type LeaveTypeCreateOrConnectWithoutLeaveBalancesInput = {
    where: Prisma.LeaveTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveTypeCreateWithoutLeaveBalancesInput, Prisma.LeaveTypeUncheckedCreateWithoutLeaveBalancesInput>;
};
export type LeaveTypeUpsertWithoutLeaveBalancesInput = {
    update: Prisma.XOR<Prisma.LeaveTypeUpdateWithoutLeaveBalancesInput, Prisma.LeaveTypeUncheckedUpdateWithoutLeaveBalancesInput>;
    create: Prisma.XOR<Prisma.LeaveTypeCreateWithoutLeaveBalancesInput, Prisma.LeaveTypeUncheckedCreateWithoutLeaveBalancesInput>;
    where?: Prisma.LeaveTypeWhereInput;
};
export type LeaveTypeUpdateToOneWithWhereWithoutLeaveBalancesInput = {
    where?: Prisma.LeaveTypeWhereInput;
    data: Prisma.XOR<Prisma.LeaveTypeUpdateWithoutLeaveBalancesInput, Prisma.LeaveTypeUncheckedUpdateWithoutLeaveBalancesInput>;
};
export type LeaveTypeUpdateWithoutLeaveBalancesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    defaultDaysPerYear?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    allowHalfDay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresAttachment?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutLeaveTypeNestedInput;
};
export type LeaveTypeUncheckedUpdateWithoutLeaveBalancesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    defaultDaysPerYear?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    allowHalfDay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresAttachment?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutLeaveTypeNestedInput;
};
export type LeaveTypeCreateWithoutLeaveRequestsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    defaultDaysPerYear?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveBalances?: Prisma.LeaveBalanceCreateNestedManyWithoutLeaveTypeInput;
};
export type LeaveTypeUncheckedCreateWithoutLeaveRequestsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    defaultDaysPerYear?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveBalances?: Prisma.LeaveBalanceUncheckedCreateNestedManyWithoutLeaveTypeInput;
};
export type LeaveTypeCreateOrConnectWithoutLeaveRequestsInput = {
    where: Prisma.LeaveTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveTypeCreateWithoutLeaveRequestsInput, Prisma.LeaveTypeUncheckedCreateWithoutLeaveRequestsInput>;
};
export type LeaveTypeUpsertWithoutLeaveRequestsInput = {
    update: Prisma.XOR<Prisma.LeaveTypeUpdateWithoutLeaveRequestsInput, Prisma.LeaveTypeUncheckedUpdateWithoutLeaveRequestsInput>;
    create: Prisma.XOR<Prisma.LeaveTypeCreateWithoutLeaveRequestsInput, Prisma.LeaveTypeUncheckedCreateWithoutLeaveRequestsInput>;
    where?: Prisma.LeaveTypeWhereInput;
};
export type LeaveTypeUpdateToOneWithWhereWithoutLeaveRequestsInput = {
    where?: Prisma.LeaveTypeWhereInput;
    data: Prisma.XOR<Prisma.LeaveTypeUpdateWithoutLeaveRequestsInput, Prisma.LeaveTypeUncheckedUpdateWithoutLeaveRequestsInput>;
};
export type LeaveTypeUpdateWithoutLeaveRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    defaultDaysPerYear?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    allowHalfDay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresAttachment?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveBalances?: Prisma.LeaveBalanceUpdateManyWithoutLeaveTypeNestedInput;
};
export type LeaveTypeUncheckedUpdateWithoutLeaveRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    defaultDaysPerYear?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isPaid?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    allowHalfDay?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    requiresAttachment?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveBalances?: Prisma.LeaveBalanceUncheckedUpdateManyWithoutLeaveTypeNestedInput;
};
export type LeaveTypeCountOutputType = {
    leaveBalances: number;
    leaveRequests: number;
};
export type LeaveTypeCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    leaveBalances?: boolean | LeaveTypeCountOutputTypeCountLeaveBalancesArgs;
    leaveRequests?: boolean | LeaveTypeCountOutputTypeCountLeaveRequestsArgs;
};
export type LeaveTypeCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeCountOutputTypeSelect<ExtArgs> | null;
};
export type LeaveTypeCountOutputTypeCountLeaveBalancesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveBalanceWhereInput;
};
export type LeaveTypeCountOutputTypeCountLeaveRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveRequestWhereInput;
};
export type LeaveTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    defaultDaysPerYear?: boolean;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    leaveBalances?: boolean | Prisma.LeaveType$leaveBalancesArgs<ExtArgs>;
    leaveRequests?: boolean | Prisma.LeaveType$leaveRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.LeaveTypeCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leaveType"]>;
export type LeaveTypeSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    defaultDaysPerYear?: boolean;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["leaveType"]>;
export type LeaveTypeSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    defaultDaysPerYear?: boolean;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["leaveType"]>;
export type LeaveTypeSelectScalar = {
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    defaultDaysPerYear?: boolean;
    isPaid?: boolean;
    allowHalfDay?: boolean;
    requiresAttachment?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type LeaveTypeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "code" | "description" | "defaultDaysPerYear" | "isPaid" | "allowHalfDay" | "requiresAttachment" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["leaveType"]>;
export type LeaveTypeInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    leaveBalances?: boolean | Prisma.LeaveType$leaveBalancesArgs<ExtArgs>;
    leaveRequests?: boolean | Prisma.LeaveType$leaveRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.LeaveTypeCountOutputTypeDefaultArgs<ExtArgs>;
};
export type LeaveTypeIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type LeaveTypeIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $LeaveTypePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LeaveType";
    objects: {
        leaveBalances: Prisma.$LeaveBalancePayload<ExtArgs>[];
        leaveRequests: Prisma.$LeaveRequestPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        code: string;
        description: string | null;
        defaultDaysPerYear: runtime.Decimal;
        isPaid: boolean;
        allowHalfDay: boolean;
        requiresAttachment: boolean;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["leaveType"]>;
    composites: {};
};
export type LeaveTypeGetPayload<S extends boolean | null | undefined | LeaveTypeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload, S>;
export type LeaveTypeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LeaveTypeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LeaveTypeCountAggregateInputType | true;
};
export interface LeaveTypeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LeaveType'];
        meta: {
            name: 'LeaveType';
        };
    };
    findUnique<T extends LeaveTypeFindUniqueArgs>(args: Prisma.SelectSubset<T, LeaveTypeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LeaveTypeClient<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LeaveTypeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LeaveTypeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeaveTypeClient<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LeaveTypeFindFirstArgs>(args?: Prisma.SelectSubset<T, LeaveTypeFindFirstArgs<ExtArgs>>): Prisma.Prisma__LeaveTypeClient<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LeaveTypeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LeaveTypeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeaveTypeClient<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LeaveTypeFindManyArgs>(args?: Prisma.SelectSubset<T, LeaveTypeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LeaveTypeCreateArgs>(args: Prisma.SelectSubset<T, LeaveTypeCreateArgs<ExtArgs>>): Prisma.Prisma__LeaveTypeClient<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LeaveTypeCreateManyArgs>(args?: Prisma.SelectSubset<T, LeaveTypeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LeaveTypeCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LeaveTypeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LeaveTypeDeleteArgs>(args: Prisma.SelectSubset<T, LeaveTypeDeleteArgs<ExtArgs>>): Prisma.Prisma__LeaveTypeClient<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LeaveTypeUpdateArgs>(args: Prisma.SelectSubset<T, LeaveTypeUpdateArgs<ExtArgs>>): Prisma.Prisma__LeaveTypeClient<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LeaveTypeDeleteManyArgs>(args?: Prisma.SelectSubset<T, LeaveTypeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LeaveTypeUpdateManyArgs>(args: Prisma.SelectSubset<T, LeaveTypeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LeaveTypeUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LeaveTypeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LeaveTypeUpsertArgs>(args: Prisma.SelectSubset<T, LeaveTypeUpsertArgs<ExtArgs>>): Prisma.Prisma__LeaveTypeClient<runtime.Types.Result.GetResult<Prisma.$LeaveTypePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LeaveTypeCountArgs>(args?: Prisma.Subset<T, LeaveTypeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LeaveTypeCountAggregateOutputType> : number>;
    aggregate<T extends LeaveTypeAggregateArgs>(args: Prisma.Subset<T, LeaveTypeAggregateArgs>): Prisma.PrismaPromise<GetLeaveTypeAggregateType<T>>;
    groupBy<T extends LeaveTypeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LeaveTypeGroupByArgs['orderBy'];
    } : {
        orderBy?: LeaveTypeGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LeaveTypeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaveTypeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LeaveTypeFieldRefs;
}
export interface Prisma__LeaveTypeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    leaveBalances<T extends Prisma.LeaveType$leaveBalancesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LeaveType$leaveBalancesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveBalancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    leaveRequests<T extends Prisma.LeaveType$leaveRequestsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LeaveType$leaveRequestsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LeaveTypeFieldRefs {
    readonly id: Prisma.FieldRef<"LeaveType", 'String'>;
    readonly name: Prisma.FieldRef<"LeaveType", 'String'>;
    readonly code: Prisma.FieldRef<"LeaveType", 'String'>;
    readonly description: Prisma.FieldRef<"LeaveType", 'String'>;
    readonly defaultDaysPerYear: Prisma.FieldRef<"LeaveType", 'Decimal'>;
    readonly isPaid: Prisma.FieldRef<"LeaveType", 'Boolean'>;
    readonly allowHalfDay: Prisma.FieldRef<"LeaveType", 'Boolean'>;
    readonly requiresAttachment: Prisma.FieldRef<"LeaveType", 'Boolean'>;
    readonly isActive: Prisma.FieldRef<"LeaveType", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"LeaveType", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"LeaveType", 'DateTime'>;
}
export type LeaveTypeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    where: Prisma.LeaveTypeWhereUniqueInput;
};
export type LeaveTypeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    where: Prisma.LeaveTypeWhereUniqueInput;
};
export type LeaveTypeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    where?: Prisma.LeaveTypeWhereInput;
    orderBy?: Prisma.LeaveTypeOrderByWithRelationInput | Prisma.LeaveTypeOrderByWithRelationInput[];
    cursor?: Prisma.LeaveTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveTypeScalarFieldEnum | Prisma.LeaveTypeScalarFieldEnum[];
};
export type LeaveTypeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    where?: Prisma.LeaveTypeWhereInput;
    orderBy?: Prisma.LeaveTypeOrderByWithRelationInput | Prisma.LeaveTypeOrderByWithRelationInput[];
    cursor?: Prisma.LeaveTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveTypeScalarFieldEnum | Prisma.LeaveTypeScalarFieldEnum[];
};
export type LeaveTypeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    where?: Prisma.LeaveTypeWhereInput;
    orderBy?: Prisma.LeaveTypeOrderByWithRelationInput | Prisma.LeaveTypeOrderByWithRelationInput[];
    cursor?: Prisma.LeaveTypeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveTypeScalarFieldEnum | Prisma.LeaveTypeScalarFieldEnum[];
};
export type LeaveTypeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveTypeCreateInput, Prisma.LeaveTypeUncheckedCreateInput>;
};
export type LeaveTypeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LeaveTypeCreateManyInput | Prisma.LeaveTypeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LeaveTypeCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    data: Prisma.LeaveTypeCreateManyInput | Prisma.LeaveTypeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LeaveTypeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveTypeUpdateInput, Prisma.LeaveTypeUncheckedUpdateInput>;
    where: Prisma.LeaveTypeWhereUniqueInput;
};
export type LeaveTypeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LeaveTypeUpdateManyMutationInput, Prisma.LeaveTypeUncheckedUpdateManyInput>;
    where?: Prisma.LeaveTypeWhereInput;
    limit?: number;
};
export type LeaveTypeUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveTypeUpdateManyMutationInput, Prisma.LeaveTypeUncheckedUpdateManyInput>;
    where?: Prisma.LeaveTypeWhereInput;
    limit?: number;
};
export type LeaveTypeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    where: Prisma.LeaveTypeWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveTypeCreateInput, Prisma.LeaveTypeUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LeaveTypeUpdateInput, Prisma.LeaveTypeUncheckedUpdateInput>;
};
export type LeaveTypeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
    where: Prisma.LeaveTypeWhereUniqueInput;
};
export type LeaveTypeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveTypeWhereInput;
    limit?: number;
};
export type LeaveType$leaveBalancesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveBalanceSelect<ExtArgs> | null;
    omit?: Prisma.LeaveBalanceOmit<ExtArgs> | null;
    include?: Prisma.LeaveBalanceInclude<ExtArgs> | null;
    where?: Prisma.LeaveBalanceWhereInput;
    orderBy?: Prisma.LeaveBalanceOrderByWithRelationInput | Prisma.LeaveBalanceOrderByWithRelationInput[];
    cursor?: Prisma.LeaveBalanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveBalanceScalarFieldEnum | Prisma.LeaveBalanceScalarFieldEnum[];
};
export type LeaveType$leaveRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveRequestSelect<ExtArgs> | null;
    omit?: Prisma.LeaveRequestOmit<ExtArgs> | null;
    include?: Prisma.LeaveRequestInclude<ExtArgs> | null;
    where?: Prisma.LeaveRequestWhereInput;
    orderBy?: Prisma.LeaveRequestOrderByWithRelationInput | Prisma.LeaveRequestOrderByWithRelationInput[];
    cursor?: Prisma.LeaveRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveRequestScalarFieldEnum | Prisma.LeaveRequestScalarFieldEnum[];
};
export type LeaveTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveTypeSelect<ExtArgs> | null;
    omit?: Prisma.LeaveTypeOmit<ExtArgs> | null;
    include?: Prisma.LeaveTypeInclude<ExtArgs> | null;
};
