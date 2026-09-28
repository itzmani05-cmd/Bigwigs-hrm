import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayrollAdjustmentModel = runtime.Types.Result.DefaultSelection<Prisma.$PayrollAdjustmentPayload>;
export type AggregatePayrollAdjustment = {
    _count: PayrollAdjustmentCountAggregateOutputType | null;
    _avg: PayrollAdjustmentAvgAggregateOutputType | null;
    _sum: PayrollAdjustmentSumAggregateOutputType | null;
    _min: PayrollAdjustmentMinAggregateOutputType | null;
    _max: PayrollAdjustmentMaxAggregateOutputType | null;
};
export type PayrollAdjustmentAvgAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type PayrollAdjustmentSumAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type PayrollAdjustmentMinAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    type: $Enums.PayrollAdjustmentType | null;
    name: string | null;
    amount: runtime.Decimal | null;
    isEarning: boolean | null;
    taxable: boolean | null;
    status: $Enums.PayrollAdjustmentStatus | null;
    reason: string | null;
    approvedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollAdjustmentMaxAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    type: $Enums.PayrollAdjustmentType | null;
    name: string | null;
    amount: runtime.Decimal | null;
    isEarning: boolean | null;
    taxable: boolean | null;
    status: $Enums.PayrollAdjustmentStatus | null;
    reason: string | null;
    approvedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollAdjustmentCountAggregateOutputType = {
    id: number;
    payrollItemId: number;
    type: number;
    name: number;
    amount: number;
    isEarning: number;
    taxable: number;
    status: number;
    reason: number;
    approvedAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PayrollAdjustmentAvgAggregateInputType = {
    amount?: true;
};
export type PayrollAdjustmentSumAggregateInputType = {
    amount?: true;
};
export type PayrollAdjustmentMinAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    type?: true;
    name?: true;
    amount?: true;
    isEarning?: true;
    taxable?: true;
    status?: true;
    reason?: true;
    approvedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollAdjustmentMaxAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    type?: true;
    name?: true;
    amount?: true;
    isEarning?: true;
    taxable?: true;
    status?: true;
    reason?: true;
    approvedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollAdjustmentCountAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    type?: true;
    name?: true;
    amount?: true;
    isEarning?: true;
    taxable?: true;
    status?: true;
    reason?: true;
    approvedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PayrollAdjustmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollAdjustmentWhereInput;
    orderBy?: Prisma.PayrollAdjustmentOrderByWithRelationInput | Prisma.PayrollAdjustmentOrderByWithRelationInput[];
    cursor?: Prisma.PayrollAdjustmentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayrollAdjustmentCountAggregateInputType;
    _avg?: PayrollAdjustmentAvgAggregateInputType;
    _sum?: PayrollAdjustmentSumAggregateInputType;
    _min?: PayrollAdjustmentMinAggregateInputType;
    _max?: PayrollAdjustmentMaxAggregateInputType;
};
export type GetPayrollAdjustmentAggregateType<T extends PayrollAdjustmentAggregateArgs> = {
    [P in keyof T & keyof AggregatePayrollAdjustment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayrollAdjustment[P]> : Prisma.GetScalarType<T[P], AggregatePayrollAdjustment[P]>;
};
export type PayrollAdjustmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollAdjustmentWhereInput;
    orderBy?: Prisma.PayrollAdjustmentOrderByWithAggregationInput | Prisma.PayrollAdjustmentOrderByWithAggregationInput[];
    by: Prisma.PayrollAdjustmentScalarFieldEnum[] | Prisma.PayrollAdjustmentScalarFieldEnum;
    having?: Prisma.PayrollAdjustmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayrollAdjustmentCountAggregateInputType | true;
    _avg?: PayrollAdjustmentAvgAggregateInputType;
    _sum?: PayrollAdjustmentSumAggregateInputType;
    _min?: PayrollAdjustmentMinAggregateInputType;
    _max?: PayrollAdjustmentMaxAggregateInputType;
};
export type PayrollAdjustmentGroupByOutputType = {
    id: string;
    payrollItemId: string;
    type: $Enums.PayrollAdjustmentType;
    name: string;
    amount: runtime.Decimal;
    isEarning: boolean;
    taxable: boolean;
    status: $Enums.PayrollAdjustmentStatus;
    reason: string | null;
    approvedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: PayrollAdjustmentCountAggregateOutputType | null;
    _avg: PayrollAdjustmentAvgAggregateOutputType | null;
    _sum: PayrollAdjustmentSumAggregateOutputType | null;
    _min: PayrollAdjustmentMinAggregateOutputType | null;
    _max: PayrollAdjustmentMaxAggregateOutputType | null;
};
export type GetPayrollAdjustmentGroupByPayload<T extends PayrollAdjustmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayrollAdjustmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayrollAdjustmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayrollAdjustmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayrollAdjustmentGroupByOutputType[P]>;
}>>;
export type PayrollAdjustmentWhereInput = {
    AND?: Prisma.PayrollAdjustmentWhereInput | Prisma.PayrollAdjustmentWhereInput[];
    OR?: Prisma.PayrollAdjustmentWhereInput[];
    NOT?: Prisma.PayrollAdjustmentWhereInput | Prisma.PayrollAdjustmentWhereInput[];
    id?: Prisma.UuidFilter<"PayrollAdjustment"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollAdjustment"> | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFilter<"PayrollAdjustment"> | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFilter<"PayrollAdjustment"> | string;
    amount?: Prisma.DecimalFilter<"PayrollAdjustment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFilter<"PayrollAdjustment"> | boolean;
    taxable?: Prisma.BoolFilter<"PayrollAdjustment"> | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFilter<"PayrollAdjustment"> | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.StringNullableFilter<"PayrollAdjustment"> | string | null;
    approvedAt?: Prisma.DateTimeNullableFilter<"PayrollAdjustment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollAdjustment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollAdjustment"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
};
export type PayrollAdjustmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isEarning?: Prisma.SortOrder;
    taxable?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    approvedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    payrollItem?: Prisma.PayrollItemOrderByWithRelationInput;
};
export type PayrollAdjustmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PayrollAdjustmentWhereInput | Prisma.PayrollAdjustmentWhereInput[];
    OR?: Prisma.PayrollAdjustmentWhereInput[];
    NOT?: Prisma.PayrollAdjustmentWhereInput | Prisma.PayrollAdjustmentWhereInput[];
    payrollItemId?: Prisma.UuidFilter<"PayrollAdjustment"> | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFilter<"PayrollAdjustment"> | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFilter<"PayrollAdjustment"> | string;
    amount?: Prisma.DecimalFilter<"PayrollAdjustment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFilter<"PayrollAdjustment"> | boolean;
    taxable?: Prisma.BoolFilter<"PayrollAdjustment"> | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFilter<"PayrollAdjustment"> | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.StringNullableFilter<"PayrollAdjustment"> | string | null;
    approvedAt?: Prisma.DateTimeNullableFilter<"PayrollAdjustment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollAdjustment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollAdjustment"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
}, "id">;
export type PayrollAdjustmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isEarning?: Prisma.SortOrder;
    taxable?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    approvedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PayrollAdjustmentCountOrderByAggregateInput;
    _avg?: Prisma.PayrollAdjustmentAvgOrderByAggregateInput;
    _max?: Prisma.PayrollAdjustmentMaxOrderByAggregateInput;
    _min?: Prisma.PayrollAdjustmentMinOrderByAggregateInput;
    _sum?: Prisma.PayrollAdjustmentSumOrderByAggregateInput;
};
export type PayrollAdjustmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayrollAdjustmentScalarWhereWithAggregatesInput | Prisma.PayrollAdjustmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayrollAdjustmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayrollAdjustmentScalarWhereWithAggregatesInput | Prisma.PayrollAdjustmentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PayrollAdjustment"> | string;
    payrollItemId?: Prisma.UuidWithAggregatesFilter<"PayrollAdjustment"> | string;
    type?: Prisma.EnumPayrollAdjustmentTypeWithAggregatesFilter<"PayrollAdjustment"> | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringWithAggregatesFilter<"PayrollAdjustment"> | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"PayrollAdjustment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolWithAggregatesFilter<"PayrollAdjustment"> | boolean;
    taxable?: Prisma.BoolWithAggregatesFilter<"PayrollAdjustment"> | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusWithAggregatesFilter<"PayrollAdjustment"> | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.StringNullableWithAggregatesFilter<"PayrollAdjustment"> | string | null;
    approvedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PayrollAdjustment"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollAdjustment"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollAdjustment"> | Date | string;
};
export type PayrollAdjustmentCreateInput = {
    id?: string;
    type: $Enums.PayrollAdjustmentType;
    name: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning: boolean;
    taxable?: boolean;
    status?: $Enums.PayrollAdjustmentStatus;
    reason?: string | null;
    approvedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutAdjustmentsInput;
};
export type PayrollAdjustmentUncheckedCreateInput = {
    id?: string;
    payrollItemId: string;
    type: $Enums.PayrollAdjustmentType;
    name: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning: boolean;
    taxable?: boolean;
    status?: $Enums.PayrollAdjustmentStatus;
    reason?: string | null;
    approvedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollAdjustmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFieldUpdateOperationsInput | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    taxable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFieldUpdateOperationsInput | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutAdjustmentsNestedInput;
};
export type PayrollAdjustmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFieldUpdateOperationsInput | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    taxable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFieldUpdateOperationsInput | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollAdjustmentCreateManyInput = {
    id?: string;
    payrollItemId: string;
    type: $Enums.PayrollAdjustmentType;
    name: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning: boolean;
    taxable?: boolean;
    status?: $Enums.PayrollAdjustmentStatus;
    reason?: string | null;
    approvedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollAdjustmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFieldUpdateOperationsInput | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    taxable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFieldUpdateOperationsInput | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollAdjustmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFieldUpdateOperationsInput | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    taxable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFieldUpdateOperationsInput | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollAdjustmentListRelationFilter = {
    every?: Prisma.PayrollAdjustmentWhereInput;
    some?: Prisma.PayrollAdjustmentWhereInput;
    none?: Prisma.PayrollAdjustmentWhereInput;
};
export type PayrollAdjustmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PayrollAdjustmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isEarning?: Prisma.SortOrder;
    taxable?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    approvedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollAdjustmentAvgOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type PayrollAdjustmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isEarning?: Prisma.SortOrder;
    taxable?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    approvedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollAdjustmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isEarning?: Prisma.SortOrder;
    taxable?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    approvedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollAdjustmentSumOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type PayrollAdjustmentCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput, Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput[] | Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollAdjustmentCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
};
export type PayrollAdjustmentUncheckedCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput, Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput[] | Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollAdjustmentCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
};
export type PayrollAdjustmentUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput, Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput[] | Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollAdjustmentUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollAdjustmentUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollAdjustmentCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
    disconnect?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
    delete?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
    connect?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
    update?: Prisma.PayrollAdjustmentUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollAdjustmentUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollAdjustmentUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollAdjustmentUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollAdjustmentScalarWhereInput | Prisma.PayrollAdjustmentScalarWhereInput[];
};
export type PayrollAdjustmentUncheckedUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput, Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput[] | Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollAdjustmentUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollAdjustmentUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollAdjustmentCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
    disconnect?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
    delete?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
    connect?: Prisma.PayrollAdjustmentWhereUniqueInput | Prisma.PayrollAdjustmentWhereUniqueInput[];
    update?: Prisma.PayrollAdjustmentUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollAdjustmentUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollAdjustmentUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollAdjustmentUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollAdjustmentScalarWhereInput | Prisma.PayrollAdjustmentScalarWhereInput[];
};
export type EnumPayrollAdjustmentTypeFieldUpdateOperationsInput = {
    set?: $Enums.PayrollAdjustmentType;
};
export type EnumPayrollAdjustmentStatusFieldUpdateOperationsInput = {
    set?: $Enums.PayrollAdjustmentStatus;
};
export type PayrollAdjustmentCreateWithoutPayrollItemInput = {
    id?: string;
    type: $Enums.PayrollAdjustmentType;
    name: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning: boolean;
    taxable?: boolean;
    status?: $Enums.PayrollAdjustmentStatus;
    reason?: string | null;
    approvedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput = {
    id?: string;
    type: $Enums.PayrollAdjustmentType;
    name: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning: boolean;
    taxable?: boolean;
    status?: $Enums.PayrollAdjustmentStatus;
    reason?: string | null;
    approvedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollAdjustmentCreateOrConnectWithoutPayrollItemInput = {
    where: Prisma.PayrollAdjustmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput, Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollAdjustmentCreateManyPayrollItemInputEnvelope = {
    data: Prisma.PayrollAdjustmentCreateManyPayrollItemInput | Prisma.PayrollAdjustmentCreateManyPayrollItemInput[];
    skipDuplicates?: boolean;
};
export type PayrollAdjustmentUpsertWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollAdjustmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollAdjustmentUpdateWithoutPayrollItemInput, Prisma.PayrollAdjustmentUncheckedUpdateWithoutPayrollItemInput>;
    create: Prisma.XOR<Prisma.PayrollAdjustmentCreateWithoutPayrollItemInput, Prisma.PayrollAdjustmentUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollAdjustmentUpdateWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollAdjustmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollAdjustmentUpdateWithoutPayrollItemInput, Prisma.PayrollAdjustmentUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayrollAdjustmentUpdateManyWithWhereWithoutPayrollItemInput = {
    where: Prisma.PayrollAdjustmentScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollAdjustmentUpdateManyMutationInput, Prisma.PayrollAdjustmentUncheckedUpdateManyWithoutPayrollItemInput>;
};
export type PayrollAdjustmentScalarWhereInput = {
    AND?: Prisma.PayrollAdjustmentScalarWhereInput | Prisma.PayrollAdjustmentScalarWhereInput[];
    OR?: Prisma.PayrollAdjustmentScalarWhereInput[];
    NOT?: Prisma.PayrollAdjustmentScalarWhereInput | Prisma.PayrollAdjustmentScalarWhereInput[];
    id?: Prisma.UuidFilter<"PayrollAdjustment"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollAdjustment"> | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFilter<"PayrollAdjustment"> | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFilter<"PayrollAdjustment"> | string;
    amount?: Prisma.DecimalFilter<"PayrollAdjustment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFilter<"PayrollAdjustment"> | boolean;
    taxable?: Prisma.BoolFilter<"PayrollAdjustment"> | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFilter<"PayrollAdjustment"> | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.StringNullableFilter<"PayrollAdjustment"> | string | null;
    approvedAt?: Prisma.DateTimeNullableFilter<"PayrollAdjustment"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollAdjustment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollAdjustment"> | Date | string;
};
export type PayrollAdjustmentCreateManyPayrollItemInput = {
    id?: string;
    type: $Enums.PayrollAdjustmentType;
    name: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning: boolean;
    taxable?: boolean;
    status?: $Enums.PayrollAdjustmentStatus;
    reason?: string | null;
    approvedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollAdjustmentUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFieldUpdateOperationsInput | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    taxable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFieldUpdateOperationsInput | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollAdjustmentUncheckedUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFieldUpdateOperationsInput | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    taxable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFieldUpdateOperationsInput | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollAdjustmentUncheckedUpdateManyWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollAdjustmentTypeFieldUpdateOperationsInput | $Enums.PayrollAdjustmentType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isEarning?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    taxable?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.EnumPayrollAdjustmentStatusFieldUpdateOperationsInput | $Enums.PayrollAdjustmentStatus;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollAdjustmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    type?: boolean;
    name?: boolean;
    amount?: boolean;
    isEarning?: boolean;
    taxable?: boolean;
    status?: boolean;
    reason?: boolean;
    approvedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollAdjustment"]>;
export type PayrollAdjustmentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    type?: boolean;
    name?: boolean;
    amount?: boolean;
    isEarning?: boolean;
    taxable?: boolean;
    status?: boolean;
    reason?: boolean;
    approvedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollAdjustment"]>;
export type PayrollAdjustmentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    type?: boolean;
    name?: boolean;
    amount?: boolean;
    isEarning?: boolean;
    taxable?: boolean;
    status?: boolean;
    reason?: boolean;
    approvedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollAdjustment"]>;
export type PayrollAdjustmentSelectScalar = {
    id?: boolean;
    payrollItemId?: boolean;
    type?: boolean;
    name?: boolean;
    amount?: boolean;
    isEarning?: boolean;
    taxable?: boolean;
    status?: boolean;
    reason?: boolean;
    approvedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PayrollAdjustmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "payrollItemId" | "type" | "name" | "amount" | "isEarning" | "taxable" | "status" | "reason" | "approvedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["payrollAdjustment"]>;
export type PayrollAdjustmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type PayrollAdjustmentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type PayrollAdjustmentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type $PayrollAdjustmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PayrollAdjustment";
    objects: {
        payrollItem: Prisma.$PayrollItemPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        payrollItemId: string;
        type: $Enums.PayrollAdjustmentType;
        name: string;
        amount: runtime.Decimal;
        isEarning: boolean;
        taxable: boolean;
        status: $Enums.PayrollAdjustmentStatus;
        reason: string | null;
        approvedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["payrollAdjustment"]>;
    composites: {};
};
export type PayrollAdjustmentGetPayload<S extends boolean | null | undefined | PayrollAdjustmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload, S>;
export type PayrollAdjustmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayrollAdjustmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayrollAdjustmentCountAggregateInputType | true;
};
export interface PayrollAdjustmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PayrollAdjustment'];
        meta: {
            name: 'PayrollAdjustment';
        };
    };
    findUnique<T extends PayrollAdjustmentFindUniqueArgs>(args: Prisma.SelectSubset<T, PayrollAdjustmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayrollAdjustmentClient<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayrollAdjustmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayrollAdjustmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollAdjustmentClient<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayrollAdjustmentFindFirstArgs>(args?: Prisma.SelectSubset<T, PayrollAdjustmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayrollAdjustmentClient<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayrollAdjustmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayrollAdjustmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollAdjustmentClient<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayrollAdjustmentFindManyArgs>(args?: Prisma.SelectSubset<T, PayrollAdjustmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayrollAdjustmentCreateArgs>(args: Prisma.SelectSubset<T, PayrollAdjustmentCreateArgs<ExtArgs>>): Prisma.Prisma__PayrollAdjustmentClient<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayrollAdjustmentCreateManyArgs>(args?: Prisma.SelectSubset<T, PayrollAdjustmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayrollAdjustmentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayrollAdjustmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayrollAdjustmentDeleteArgs>(args: Prisma.SelectSubset<T, PayrollAdjustmentDeleteArgs<ExtArgs>>): Prisma.Prisma__PayrollAdjustmentClient<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayrollAdjustmentUpdateArgs>(args: Prisma.SelectSubset<T, PayrollAdjustmentUpdateArgs<ExtArgs>>): Prisma.Prisma__PayrollAdjustmentClient<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayrollAdjustmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayrollAdjustmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayrollAdjustmentUpdateManyArgs>(args: Prisma.SelectSubset<T, PayrollAdjustmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayrollAdjustmentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayrollAdjustmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayrollAdjustmentUpsertArgs>(args: Prisma.SelectSubset<T, PayrollAdjustmentUpsertArgs<ExtArgs>>): Prisma.Prisma__PayrollAdjustmentClient<runtime.Types.Result.GetResult<Prisma.$PayrollAdjustmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayrollAdjustmentCountArgs>(args?: Prisma.Subset<T, PayrollAdjustmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayrollAdjustmentCountAggregateOutputType> : number>;
    aggregate<T extends PayrollAdjustmentAggregateArgs>(args: Prisma.Subset<T, PayrollAdjustmentAggregateArgs>): Prisma.PrismaPromise<GetPayrollAdjustmentAggregateType<T>>;
    groupBy<T extends PayrollAdjustmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayrollAdjustmentGroupByArgs['orderBy'];
    } : {
        orderBy?: PayrollAdjustmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayrollAdjustmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayrollAdjustmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayrollAdjustmentFieldRefs;
}
export interface Prisma__PayrollAdjustmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    payrollItem<T extends Prisma.PayrollItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollItemDefaultArgs<ExtArgs>>): Prisma.Prisma__PayrollItemClient<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayrollAdjustmentFieldRefs {
    readonly id: Prisma.FieldRef<"PayrollAdjustment", 'String'>;
    readonly payrollItemId: Prisma.FieldRef<"PayrollAdjustment", 'String'>;
    readonly type: Prisma.FieldRef<"PayrollAdjustment", 'PayrollAdjustmentType'>;
    readonly name: Prisma.FieldRef<"PayrollAdjustment", 'String'>;
    readonly amount: Prisma.FieldRef<"PayrollAdjustment", 'Decimal'>;
    readonly isEarning: Prisma.FieldRef<"PayrollAdjustment", 'Boolean'>;
    readonly taxable: Prisma.FieldRef<"PayrollAdjustment", 'Boolean'>;
    readonly status: Prisma.FieldRef<"PayrollAdjustment", 'PayrollAdjustmentStatus'>;
    readonly reason: Prisma.FieldRef<"PayrollAdjustment", 'String'>;
    readonly approvedAt: Prisma.FieldRef<"PayrollAdjustment", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"PayrollAdjustment", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"PayrollAdjustment", 'DateTime'>;
}
export type PayrollAdjustmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    where: Prisma.PayrollAdjustmentWhereUniqueInput;
};
export type PayrollAdjustmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    where: Prisma.PayrollAdjustmentWhereUniqueInput;
};
export type PayrollAdjustmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    where?: Prisma.PayrollAdjustmentWhereInput;
    orderBy?: Prisma.PayrollAdjustmentOrderByWithRelationInput | Prisma.PayrollAdjustmentOrderByWithRelationInput[];
    cursor?: Prisma.PayrollAdjustmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollAdjustmentScalarFieldEnum | Prisma.PayrollAdjustmentScalarFieldEnum[];
};
export type PayrollAdjustmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    where?: Prisma.PayrollAdjustmentWhereInput;
    orderBy?: Prisma.PayrollAdjustmentOrderByWithRelationInput | Prisma.PayrollAdjustmentOrderByWithRelationInput[];
    cursor?: Prisma.PayrollAdjustmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollAdjustmentScalarFieldEnum | Prisma.PayrollAdjustmentScalarFieldEnum[];
};
export type PayrollAdjustmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    where?: Prisma.PayrollAdjustmentWhereInput;
    orderBy?: Prisma.PayrollAdjustmentOrderByWithRelationInput | Prisma.PayrollAdjustmentOrderByWithRelationInput[];
    cursor?: Prisma.PayrollAdjustmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollAdjustmentScalarFieldEnum | Prisma.PayrollAdjustmentScalarFieldEnum[];
};
export type PayrollAdjustmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollAdjustmentCreateInput, Prisma.PayrollAdjustmentUncheckedCreateInput>;
};
export type PayrollAdjustmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayrollAdjustmentCreateManyInput | Prisma.PayrollAdjustmentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollAdjustmentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    data: Prisma.PayrollAdjustmentCreateManyInput | Prisma.PayrollAdjustmentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PayrollAdjustmentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PayrollAdjustmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollAdjustmentUpdateInput, Prisma.PayrollAdjustmentUncheckedUpdateInput>;
    where: Prisma.PayrollAdjustmentWhereUniqueInput;
};
export type PayrollAdjustmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayrollAdjustmentUpdateManyMutationInput, Prisma.PayrollAdjustmentUncheckedUpdateManyInput>;
    where?: Prisma.PayrollAdjustmentWhereInput;
    limit?: number;
};
export type PayrollAdjustmentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollAdjustmentUpdateManyMutationInput, Prisma.PayrollAdjustmentUncheckedUpdateManyInput>;
    where?: Prisma.PayrollAdjustmentWhereInput;
    limit?: number;
    include?: Prisma.PayrollAdjustmentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PayrollAdjustmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    where: Prisma.PayrollAdjustmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollAdjustmentCreateInput, Prisma.PayrollAdjustmentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayrollAdjustmentUpdateInput, Prisma.PayrollAdjustmentUncheckedUpdateInput>;
};
export type PayrollAdjustmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
    where: Prisma.PayrollAdjustmentWhereUniqueInput;
};
export type PayrollAdjustmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollAdjustmentWhereInput;
    limit?: number;
};
export type PayrollAdjustmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollAdjustmentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollAdjustmentOmit<ExtArgs> | null;
    include?: Prisma.PayrollAdjustmentInclude<ExtArgs> | null;
};
