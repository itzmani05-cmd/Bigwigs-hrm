import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayrollPaymentModel = runtime.Types.Result.DefaultSelection<Prisma.$PayrollPaymentPayload>;
export type AggregatePayrollPayment = {
    _count: PayrollPaymentCountAggregateOutputType | null;
    _avg: PayrollPaymentAvgAggregateOutputType | null;
    _sum: PayrollPaymentSumAggregateOutputType | null;
    _min: PayrollPaymentMinAggregateOutputType | null;
    _max: PayrollPaymentMaxAggregateOutputType | null;
};
export type PayrollPaymentAvgAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type PayrollPaymentSumAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type PayrollPaymentMinAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    amount: runtime.Decimal | null;
    method: $Enums.PayrollPaymentMethod | null;
    status: $Enums.PayrollPaymentStatus | null;
    bankAccountLast4: string | null;
    transactionRef: string | null;
    paidAt: Date | null;
    failedAt: Date | null;
    failureReason: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollPaymentMaxAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    amount: runtime.Decimal | null;
    method: $Enums.PayrollPaymentMethod | null;
    status: $Enums.PayrollPaymentStatus | null;
    bankAccountLast4: string | null;
    transactionRef: string | null;
    paidAt: Date | null;
    failedAt: Date | null;
    failureReason: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollPaymentCountAggregateOutputType = {
    id: number;
    payrollItemId: number;
    amount: number;
    method: number;
    status: number;
    bankAccountLast4: number;
    transactionRef: number;
    paidAt: number;
    failedAt: number;
    failureReason: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PayrollPaymentAvgAggregateInputType = {
    amount?: true;
};
export type PayrollPaymentSumAggregateInputType = {
    amount?: true;
};
export type PayrollPaymentMinAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    amount?: true;
    method?: true;
    status?: true;
    bankAccountLast4?: true;
    transactionRef?: true;
    paidAt?: true;
    failedAt?: true;
    failureReason?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollPaymentMaxAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    amount?: true;
    method?: true;
    status?: true;
    bankAccountLast4?: true;
    transactionRef?: true;
    paidAt?: true;
    failedAt?: true;
    failureReason?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollPaymentCountAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    amount?: true;
    method?: true;
    status?: true;
    bankAccountLast4?: true;
    transactionRef?: true;
    paidAt?: true;
    failedAt?: true;
    failureReason?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PayrollPaymentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollPaymentWhereInput;
    orderBy?: Prisma.PayrollPaymentOrderByWithRelationInput | Prisma.PayrollPaymentOrderByWithRelationInput[];
    cursor?: Prisma.PayrollPaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayrollPaymentCountAggregateInputType;
    _avg?: PayrollPaymentAvgAggregateInputType;
    _sum?: PayrollPaymentSumAggregateInputType;
    _min?: PayrollPaymentMinAggregateInputType;
    _max?: PayrollPaymentMaxAggregateInputType;
};
export type GetPayrollPaymentAggregateType<T extends PayrollPaymentAggregateArgs> = {
    [P in keyof T & keyof AggregatePayrollPayment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayrollPayment[P]> : Prisma.GetScalarType<T[P], AggregatePayrollPayment[P]>;
};
export type PayrollPaymentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollPaymentWhereInput;
    orderBy?: Prisma.PayrollPaymentOrderByWithAggregationInput | Prisma.PayrollPaymentOrderByWithAggregationInput[];
    by: Prisma.PayrollPaymentScalarFieldEnum[] | Prisma.PayrollPaymentScalarFieldEnum;
    having?: Prisma.PayrollPaymentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayrollPaymentCountAggregateInputType | true;
    _avg?: PayrollPaymentAvgAggregateInputType;
    _sum?: PayrollPaymentSumAggregateInputType;
    _min?: PayrollPaymentMinAggregateInputType;
    _max?: PayrollPaymentMaxAggregateInputType;
};
export type PayrollPaymentGroupByOutputType = {
    id: string;
    payrollItemId: string;
    amount: runtime.Decimal;
    method: $Enums.PayrollPaymentMethod;
    status: $Enums.PayrollPaymentStatus;
    bankAccountLast4: string | null;
    transactionRef: string | null;
    paidAt: Date | null;
    failedAt: Date | null;
    failureReason: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: PayrollPaymentCountAggregateOutputType | null;
    _avg: PayrollPaymentAvgAggregateOutputType | null;
    _sum: PayrollPaymentSumAggregateOutputType | null;
    _min: PayrollPaymentMinAggregateOutputType | null;
    _max: PayrollPaymentMaxAggregateOutputType | null;
};
export type GetPayrollPaymentGroupByPayload<T extends PayrollPaymentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayrollPaymentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayrollPaymentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayrollPaymentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayrollPaymentGroupByOutputType[P]>;
}>>;
export type PayrollPaymentWhereInput = {
    AND?: Prisma.PayrollPaymentWhereInput | Prisma.PayrollPaymentWhereInput[];
    OR?: Prisma.PayrollPaymentWhereInput[];
    NOT?: Prisma.PayrollPaymentWhereInput | Prisma.PayrollPaymentWhereInput[];
    id?: Prisma.UuidFilter<"PayrollPayment"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollPayment"> | string;
    amount?: Prisma.DecimalFilter<"PayrollPayment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFilter<"PayrollPayment"> | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFilter<"PayrollPayment"> | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    transactionRef?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    paidAt?: Prisma.DateTimeNullableFilter<"PayrollPayment"> | Date | string | null;
    failedAt?: Prisma.DateTimeNullableFilter<"PayrollPayment"> | Date | string | null;
    failureReason?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollPayment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollPayment"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
};
export type PayrollPaymentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    bankAccountLast4?: Prisma.SortOrderInput | Prisma.SortOrder;
    transactionRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    failedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    failureReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    payrollItem?: Prisma.PayrollItemOrderByWithRelationInput;
};
export type PayrollPaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PayrollPaymentWhereInput | Prisma.PayrollPaymentWhereInput[];
    OR?: Prisma.PayrollPaymentWhereInput[];
    NOT?: Prisma.PayrollPaymentWhereInput | Prisma.PayrollPaymentWhereInput[];
    payrollItemId?: Prisma.UuidFilter<"PayrollPayment"> | string;
    amount?: Prisma.DecimalFilter<"PayrollPayment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFilter<"PayrollPayment"> | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFilter<"PayrollPayment"> | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    transactionRef?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    paidAt?: Prisma.DateTimeNullableFilter<"PayrollPayment"> | Date | string | null;
    failedAt?: Prisma.DateTimeNullableFilter<"PayrollPayment"> | Date | string | null;
    failureReason?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollPayment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollPayment"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
}, "id">;
export type PayrollPaymentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    bankAccountLast4?: Prisma.SortOrderInput | Prisma.SortOrder;
    transactionRef?: Prisma.SortOrderInput | Prisma.SortOrder;
    paidAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    failedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    failureReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PayrollPaymentCountOrderByAggregateInput;
    _avg?: Prisma.PayrollPaymentAvgOrderByAggregateInput;
    _max?: Prisma.PayrollPaymentMaxOrderByAggregateInput;
    _min?: Prisma.PayrollPaymentMinOrderByAggregateInput;
    _sum?: Prisma.PayrollPaymentSumOrderByAggregateInput;
};
export type PayrollPaymentScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayrollPaymentScalarWhereWithAggregatesInput | Prisma.PayrollPaymentScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayrollPaymentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayrollPaymentScalarWhereWithAggregatesInput | Prisma.PayrollPaymentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PayrollPayment"> | string;
    payrollItemId?: Prisma.UuidWithAggregatesFilter<"PayrollPayment"> | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"PayrollPayment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodWithAggregatesFilter<"PayrollPayment"> | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusWithAggregatesFilter<"PayrollPayment"> | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.StringNullableWithAggregatesFilter<"PayrollPayment"> | string | null;
    transactionRef?: Prisma.StringNullableWithAggregatesFilter<"PayrollPayment"> | string | null;
    paidAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PayrollPayment"> | Date | string | null;
    failedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PayrollPayment"> | Date | string | null;
    failureReason?: Prisma.StringNullableWithAggregatesFilter<"PayrollPayment"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollPayment"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollPayment"> | Date | string;
};
export type PayrollPaymentCreateInput = {
    id?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    method: $Enums.PayrollPaymentMethod;
    status?: $Enums.PayrollPaymentStatus;
    bankAccountLast4?: string | null;
    transactionRef?: string | null;
    paidAt?: Date | string | null;
    failedAt?: Date | string | null;
    failureReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutPaymentsInput;
};
export type PayrollPaymentUncheckedCreateInput = {
    id?: string;
    payrollItemId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    method: $Enums.PayrollPaymentMethod;
    status?: $Enums.PayrollPaymentStatus;
    bankAccountLast4?: string | null;
    transactionRef?: string | null;
    paidAt?: Date | string | null;
    failedAt?: Date | string | null;
    failureReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollPaymentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFieldUpdateOperationsInput | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFieldUpdateOperationsInput | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutPaymentsNestedInput;
};
export type PayrollPaymentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFieldUpdateOperationsInput | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFieldUpdateOperationsInput | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollPaymentCreateManyInput = {
    id?: string;
    payrollItemId: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    method: $Enums.PayrollPaymentMethod;
    status?: $Enums.PayrollPaymentStatus;
    bankAccountLast4?: string | null;
    transactionRef?: string | null;
    paidAt?: Date | string | null;
    failedAt?: Date | string | null;
    failureReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollPaymentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFieldUpdateOperationsInput | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFieldUpdateOperationsInput | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollPaymentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFieldUpdateOperationsInput | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFieldUpdateOperationsInput | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollPaymentListRelationFilter = {
    every?: Prisma.PayrollPaymentWhereInput;
    some?: Prisma.PayrollPaymentWhereInput;
    none?: Prisma.PayrollPaymentWhereInput;
};
export type PayrollPaymentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PayrollPaymentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    bankAccountLast4?: Prisma.SortOrder;
    transactionRef?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    failedAt?: Prisma.SortOrder;
    failureReason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollPaymentAvgOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type PayrollPaymentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    bankAccountLast4?: Prisma.SortOrder;
    transactionRef?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    failedAt?: Prisma.SortOrder;
    failureReason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollPaymentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    method?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    bankAccountLast4?: Prisma.SortOrder;
    transactionRef?: Prisma.SortOrder;
    paidAt?: Prisma.SortOrder;
    failedAt?: Prisma.SortOrder;
    failureReason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollPaymentSumOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type PayrollPaymentCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollPaymentCreateWithoutPayrollItemInput, Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollPaymentCreateWithoutPayrollItemInput[] | Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollPaymentCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollPaymentCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollPaymentCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
};
export type PayrollPaymentUncheckedCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollPaymentCreateWithoutPayrollItemInput, Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollPaymentCreateWithoutPayrollItemInput[] | Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollPaymentCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollPaymentCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollPaymentCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
};
export type PayrollPaymentUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollPaymentCreateWithoutPayrollItemInput, Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollPaymentCreateWithoutPayrollItemInput[] | Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollPaymentCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollPaymentCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollPaymentUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollPaymentUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollPaymentCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
    disconnect?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
    delete?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
    connect?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
    update?: Prisma.PayrollPaymentUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollPaymentUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollPaymentUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollPaymentUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollPaymentScalarWhereInput | Prisma.PayrollPaymentScalarWhereInput[];
};
export type PayrollPaymentUncheckedUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollPaymentCreateWithoutPayrollItemInput, Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollPaymentCreateWithoutPayrollItemInput[] | Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollPaymentCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollPaymentCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollPaymentUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollPaymentUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollPaymentCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
    disconnect?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
    delete?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
    connect?: Prisma.PayrollPaymentWhereUniqueInput | Prisma.PayrollPaymentWhereUniqueInput[];
    update?: Prisma.PayrollPaymentUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollPaymentUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollPaymentUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollPaymentUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollPaymentScalarWhereInput | Prisma.PayrollPaymentScalarWhereInput[];
};
export type EnumPayrollPaymentMethodFieldUpdateOperationsInput = {
    set?: $Enums.PayrollPaymentMethod;
};
export type EnumPayrollPaymentStatusFieldUpdateOperationsInput = {
    set?: $Enums.PayrollPaymentStatus;
};
export type PayrollPaymentCreateWithoutPayrollItemInput = {
    id?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    method: $Enums.PayrollPaymentMethod;
    status?: $Enums.PayrollPaymentStatus;
    bankAccountLast4?: string | null;
    transactionRef?: string | null;
    paidAt?: Date | string | null;
    failedAt?: Date | string | null;
    failureReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollPaymentUncheckedCreateWithoutPayrollItemInput = {
    id?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    method: $Enums.PayrollPaymentMethod;
    status?: $Enums.PayrollPaymentStatus;
    bankAccountLast4?: string | null;
    transactionRef?: string | null;
    paidAt?: Date | string | null;
    failedAt?: Date | string | null;
    failureReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollPaymentCreateOrConnectWithoutPayrollItemInput = {
    where: Prisma.PayrollPaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollPaymentCreateWithoutPayrollItemInput, Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollPaymentCreateManyPayrollItemInputEnvelope = {
    data: Prisma.PayrollPaymentCreateManyPayrollItemInput | Prisma.PayrollPaymentCreateManyPayrollItemInput[];
    skipDuplicates?: boolean;
};
export type PayrollPaymentUpsertWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollPaymentWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollPaymentUpdateWithoutPayrollItemInput, Prisma.PayrollPaymentUncheckedUpdateWithoutPayrollItemInput>;
    create: Prisma.XOR<Prisma.PayrollPaymentCreateWithoutPayrollItemInput, Prisma.PayrollPaymentUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollPaymentUpdateWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollPaymentWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollPaymentUpdateWithoutPayrollItemInput, Prisma.PayrollPaymentUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayrollPaymentUpdateManyWithWhereWithoutPayrollItemInput = {
    where: Prisma.PayrollPaymentScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollPaymentUpdateManyMutationInput, Prisma.PayrollPaymentUncheckedUpdateManyWithoutPayrollItemInput>;
};
export type PayrollPaymentScalarWhereInput = {
    AND?: Prisma.PayrollPaymentScalarWhereInput | Prisma.PayrollPaymentScalarWhereInput[];
    OR?: Prisma.PayrollPaymentScalarWhereInput[];
    NOT?: Prisma.PayrollPaymentScalarWhereInput | Prisma.PayrollPaymentScalarWhereInput[];
    id?: Prisma.UuidFilter<"PayrollPayment"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollPayment"> | string;
    amount?: Prisma.DecimalFilter<"PayrollPayment"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFilter<"PayrollPayment"> | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFilter<"PayrollPayment"> | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    transactionRef?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    paidAt?: Prisma.DateTimeNullableFilter<"PayrollPayment"> | Date | string | null;
    failedAt?: Prisma.DateTimeNullableFilter<"PayrollPayment"> | Date | string | null;
    failureReason?: Prisma.StringNullableFilter<"PayrollPayment"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollPayment"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollPayment"> | Date | string;
};
export type PayrollPaymentCreateManyPayrollItemInput = {
    id?: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    method: $Enums.PayrollPaymentMethod;
    status?: $Enums.PayrollPaymentStatus;
    bankAccountLast4?: string | null;
    transactionRef?: string | null;
    paidAt?: Date | string | null;
    failedAt?: Date | string | null;
    failureReason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollPaymentUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFieldUpdateOperationsInput | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFieldUpdateOperationsInput | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollPaymentUncheckedUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFieldUpdateOperationsInput | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFieldUpdateOperationsInput | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollPaymentUncheckedUpdateManyWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    method?: Prisma.EnumPayrollPaymentMethodFieldUpdateOperationsInput | $Enums.PayrollPaymentMethod;
    status?: Prisma.EnumPayrollPaymentStatusFieldUpdateOperationsInput | $Enums.PayrollPaymentStatus;
    bankAccountLast4?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    transactionRef?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    paidAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    failureReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollPaymentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    amount?: boolean;
    method?: boolean;
    status?: boolean;
    bankAccountLast4?: boolean;
    transactionRef?: boolean;
    paidAt?: boolean;
    failedAt?: boolean;
    failureReason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollPayment"]>;
export type PayrollPaymentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    amount?: boolean;
    method?: boolean;
    status?: boolean;
    bankAccountLast4?: boolean;
    transactionRef?: boolean;
    paidAt?: boolean;
    failedAt?: boolean;
    failureReason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollPayment"]>;
export type PayrollPaymentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    amount?: boolean;
    method?: boolean;
    status?: boolean;
    bankAccountLast4?: boolean;
    transactionRef?: boolean;
    paidAt?: boolean;
    failedAt?: boolean;
    failureReason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollPayment"]>;
export type PayrollPaymentSelectScalar = {
    id?: boolean;
    payrollItemId?: boolean;
    amount?: boolean;
    method?: boolean;
    status?: boolean;
    bankAccountLast4?: boolean;
    transactionRef?: boolean;
    paidAt?: boolean;
    failedAt?: boolean;
    failureReason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PayrollPaymentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "payrollItemId" | "amount" | "method" | "status" | "bankAccountLast4" | "transactionRef" | "paidAt" | "failedAt" | "failureReason" | "createdAt" | "updatedAt", ExtArgs["result"]["payrollPayment"]>;
export type PayrollPaymentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type PayrollPaymentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type PayrollPaymentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type $PayrollPaymentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PayrollPayment";
    objects: {
        payrollItem: Prisma.$PayrollItemPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        payrollItemId: string;
        amount: runtime.Decimal;
        method: $Enums.PayrollPaymentMethod;
        status: $Enums.PayrollPaymentStatus;
        bankAccountLast4: string | null;
        transactionRef: string | null;
        paidAt: Date | null;
        failedAt: Date | null;
        failureReason: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["payrollPayment"]>;
    composites: {};
};
export type PayrollPaymentGetPayload<S extends boolean | null | undefined | PayrollPaymentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload, S>;
export type PayrollPaymentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayrollPaymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayrollPaymentCountAggregateInputType | true;
};
export interface PayrollPaymentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PayrollPayment'];
        meta: {
            name: 'PayrollPayment';
        };
    };
    findUnique<T extends PayrollPaymentFindUniqueArgs>(args: Prisma.SelectSubset<T, PayrollPaymentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayrollPaymentClient<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayrollPaymentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayrollPaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollPaymentClient<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayrollPaymentFindFirstArgs>(args?: Prisma.SelectSubset<T, PayrollPaymentFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayrollPaymentClient<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayrollPaymentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayrollPaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollPaymentClient<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayrollPaymentFindManyArgs>(args?: Prisma.SelectSubset<T, PayrollPaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayrollPaymentCreateArgs>(args: Prisma.SelectSubset<T, PayrollPaymentCreateArgs<ExtArgs>>): Prisma.Prisma__PayrollPaymentClient<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayrollPaymentCreateManyArgs>(args?: Prisma.SelectSubset<T, PayrollPaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayrollPaymentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayrollPaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayrollPaymentDeleteArgs>(args: Prisma.SelectSubset<T, PayrollPaymentDeleteArgs<ExtArgs>>): Prisma.Prisma__PayrollPaymentClient<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayrollPaymentUpdateArgs>(args: Prisma.SelectSubset<T, PayrollPaymentUpdateArgs<ExtArgs>>): Prisma.Prisma__PayrollPaymentClient<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayrollPaymentDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayrollPaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayrollPaymentUpdateManyArgs>(args: Prisma.SelectSubset<T, PayrollPaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayrollPaymentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayrollPaymentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayrollPaymentUpsertArgs>(args: Prisma.SelectSubset<T, PayrollPaymentUpsertArgs<ExtArgs>>): Prisma.Prisma__PayrollPaymentClient<runtime.Types.Result.GetResult<Prisma.$PayrollPaymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayrollPaymentCountArgs>(args?: Prisma.Subset<T, PayrollPaymentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayrollPaymentCountAggregateOutputType> : number>;
    aggregate<T extends PayrollPaymentAggregateArgs>(args: Prisma.Subset<T, PayrollPaymentAggregateArgs>): Prisma.PrismaPromise<GetPayrollPaymentAggregateType<T>>;
    groupBy<T extends PayrollPaymentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayrollPaymentGroupByArgs['orderBy'];
    } : {
        orderBy?: PayrollPaymentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayrollPaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayrollPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayrollPaymentFieldRefs;
}
export interface Prisma__PayrollPaymentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    payrollItem<T extends Prisma.PayrollItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollItemDefaultArgs<ExtArgs>>): Prisma.Prisma__PayrollItemClient<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayrollPaymentFieldRefs {
    readonly id: Prisma.FieldRef<"PayrollPayment", 'String'>;
    readonly payrollItemId: Prisma.FieldRef<"PayrollPayment", 'String'>;
    readonly amount: Prisma.FieldRef<"PayrollPayment", 'Decimal'>;
    readonly method: Prisma.FieldRef<"PayrollPayment", 'PayrollPaymentMethod'>;
    readonly status: Prisma.FieldRef<"PayrollPayment", 'PayrollPaymentStatus'>;
    readonly bankAccountLast4: Prisma.FieldRef<"PayrollPayment", 'String'>;
    readonly transactionRef: Prisma.FieldRef<"PayrollPayment", 'String'>;
    readonly paidAt: Prisma.FieldRef<"PayrollPayment", 'DateTime'>;
    readonly failedAt: Prisma.FieldRef<"PayrollPayment", 'DateTime'>;
    readonly failureReason: Prisma.FieldRef<"PayrollPayment", 'String'>;
    readonly createdAt: Prisma.FieldRef<"PayrollPayment", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"PayrollPayment", 'DateTime'>;
}
export type PayrollPaymentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    where: Prisma.PayrollPaymentWhereUniqueInput;
};
export type PayrollPaymentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    where: Prisma.PayrollPaymentWhereUniqueInput;
};
export type PayrollPaymentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    where?: Prisma.PayrollPaymentWhereInput;
    orderBy?: Prisma.PayrollPaymentOrderByWithRelationInput | Prisma.PayrollPaymentOrderByWithRelationInput[];
    cursor?: Prisma.PayrollPaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollPaymentScalarFieldEnum | Prisma.PayrollPaymentScalarFieldEnum[];
};
export type PayrollPaymentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    where?: Prisma.PayrollPaymentWhereInput;
    orderBy?: Prisma.PayrollPaymentOrderByWithRelationInput | Prisma.PayrollPaymentOrderByWithRelationInput[];
    cursor?: Prisma.PayrollPaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollPaymentScalarFieldEnum | Prisma.PayrollPaymentScalarFieldEnum[];
};
export type PayrollPaymentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    where?: Prisma.PayrollPaymentWhereInput;
    orderBy?: Prisma.PayrollPaymentOrderByWithRelationInput | Prisma.PayrollPaymentOrderByWithRelationInput[];
    cursor?: Prisma.PayrollPaymentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollPaymentScalarFieldEnum | Prisma.PayrollPaymentScalarFieldEnum[];
};
export type PayrollPaymentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollPaymentCreateInput, Prisma.PayrollPaymentUncheckedCreateInput>;
};
export type PayrollPaymentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayrollPaymentCreateManyInput | Prisma.PayrollPaymentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollPaymentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    data: Prisma.PayrollPaymentCreateManyInput | Prisma.PayrollPaymentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PayrollPaymentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PayrollPaymentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollPaymentUpdateInput, Prisma.PayrollPaymentUncheckedUpdateInput>;
    where: Prisma.PayrollPaymentWhereUniqueInput;
};
export type PayrollPaymentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayrollPaymentUpdateManyMutationInput, Prisma.PayrollPaymentUncheckedUpdateManyInput>;
    where?: Prisma.PayrollPaymentWhereInput;
    limit?: number;
};
export type PayrollPaymentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollPaymentUpdateManyMutationInput, Prisma.PayrollPaymentUncheckedUpdateManyInput>;
    where?: Prisma.PayrollPaymentWhereInput;
    limit?: number;
    include?: Prisma.PayrollPaymentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PayrollPaymentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    where: Prisma.PayrollPaymentWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollPaymentCreateInput, Prisma.PayrollPaymentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayrollPaymentUpdateInput, Prisma.PayrollPaymentUncheckedUpdateInput>;
};
export type PayrollPaymentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
    where: Prisma.PayrollPaymentWhereUniqueInput;
};
export type PayrollPaymentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollPaymentWhereInput;
    limit?: number;
};
export type PayrollPaymentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollPaymentSelect<ExtArgs> | null;
    omit?: Prisma.PayrollPaymentOmit<ExtArgs> | null;
    include?: Prisma.PayrollPaymentInclude<ExtArgs> | null;
};
