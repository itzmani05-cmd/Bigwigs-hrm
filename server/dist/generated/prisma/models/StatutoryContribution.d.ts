import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StatutoryContributionModel = runtime.Types.Result.DefaultSelection<Prisma.$StatutoryContributionPayload>;
export type AggregateStatutoryContribution = {
    _count: StatutoryContributionCountAggregateOutputType | null;
    _avg: StatutoryContributionAvgAggregateOutputType | null;
    _sum: StatutoryContributionSumAggregateOutputType | null;
    _min: StatutoryContributionMinAggregateOutputType | null;
    _max: StatutoryContributionMaxAggregateOutputType | null;
};
export type StatutoryContributionAvgAggregateOutputType = {
    wageBase: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type StatutoryContributionSumAggregateOutputType = {
    wageBase: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type StatutoryContributionMinAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    type: $Enums.StatutoryType | null;
    side: $Enums.ContributionSide | null;
    wageBase: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    subType: string | null;
    ruleVersion: string | null;
    calculationDescription: string | null;
    createdAt: Date | null;
};
export type StatutoryContributionMaxAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    type: $Enums.StatutoryType | null;
    side: $Enums.ContributionSide | null;
    wageBase: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    subType: string | null;
    ruleVersion: string | null;
    calculationDescription: string | null;
    createdAt: Date | null;
};
export type StatutoryContributionCountAggregateOutputType = {
    id: number;
    payrollItemId: number;
    type: number;
    side: number;
    wageBase: number;
    rate: number;
    amount: number;
    subType: number;
    ruleVersion: number;
    calculationDescription: number;
    createdAt: number;
    _all: number;
};
export type StatutoryContributionAvgAggregateInputType = {
    wageBase?: true;
    rate?: true;
    amount?: true;
};
export type StatutoryContributionSumAggregateInputType = {
    wageBase?: true;
    rate?: true;
    amount?: true;
};
export type StatutoryContributionMinAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    type?: true;
    side?: true;
    wageBase?: true;
    rate?: true;
    amount?: true;
    subType?: true;
    ruleVersion?: true;
    calculationDescription?: true;
    createdAt?: true;
};
export type StatutoryContributionMaxAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    type?: true;
    side?: true;
    wageBase?: true;
    rate?: true;
    amount?: true;
    subType?: true;
    ruleVersion?: true;
    calculationDescription?: true;
    createdAt?: true;
};
export type StatutoryContributionCountAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    type?: true;
    side?: true;
    wageBase?: true;
    rate?: true;
    amount?: true;
    subType?: true;
    ruleVersion?: true;
    calculationDescription?: true;
    createdAt?: true;
    _all?: true;
};
export type StatutoryContributionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StatutoryContributionWhereInput;
    orderBy?: Prisma.StatutoryContributionOrderByWithRelationInput | Prisma.StatutoryContributionOrderByWithRelationInput[];
    cursor?: Prisma.StatutoryContributionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StatutoryContributionCountAggregateInputType;
    _avg?: StatutoryContributionAvgAggregateInputType;
    _sum?: StatutoryContributionSumAggregateInputType;
    _min?: StatutoryContributionMinAggregateInputType;
    _max?: StatutoryContributionMaxAggregateInputType;
};
export type GetStatutoryContributionAggregateType<T extends StatutoryContributionAggregateArgs> = {
    [P in keyof T & keyof AggregateStatutoryContribution]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStatutoryContribution[P]> : Prisma.GetScalarType<T[P], AggregateStatutoryContribution[P]>;
};
export type StatutoryContributionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StatutoryContributionWhereInput;
    orderBy?: Prisma.StatutoryContributionOrderByWithAggregationInput | Prisma.StatutoryContributionOrderByWithAggregationInput[];
    by: Prisma.StatutoryContributionScalarFieldEnum[] | Prisma.StatutoryContributionScalarFieldEnum;
    having?: Prisma.StatutoryContributionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StatutoryContributionCountAggregateInputType | true;
    _avg?: StatutoryContributionAvgAggregateInputType;
    _sum?: StatutoryContributionSumAggregateInputType;
    _min?: StatutoryContributionMinAggregateInputType;
    _max?: StatutoryContributionMaxAggregateInputType;
};
export type StatutoryContributionGroupByOutputType = {
    id: string;
    payrollItemId: string;
    type: $Enums.StatutoryType;
    side: $Enums.ContributionSide;
    wageBase: runtime.Decimal;
    rate: runtime.Decimal;
    amount: runtime.Decimal;
    subType: string | null;
    ruleVersion: string | null;
    calculationDescription: string | null;
    createdAt: Date;
    _count: StatutoryContributionCountAggregateOutputType | null;
    _avg: StatutoryContributionAvgAggregateOutputType | null;
    _sum: StatutoryContributionSumAggregateOutputType | null;
    _min: StatutoryContributionMinAggregateOutputType | null;
    _max: StatutoryContributionMaxAggregateOutputType | null;
};
export type GetStatutoryContributionGroupByPayload<T extends StatutoryContributionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StatutoryContributionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StatutoryContributionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StatutoryContributionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StatutoryContributionGroupByOutputType[P]>;
}>>;
export type StatutoryContributionWhereInput = {
    AND?: Prisma.StatutoryContributionWhereInput | Prisma.StatutoryContributionWhereInput[];
    OR?: Prisma.StatutoryContributionWhereInput[];
    NOT?: Prisma.StatutoryContributionWhereInput | Prisma.StatutoryContributionWhereInput[];
    id?: Prisma.UuidFilter<"StatutoryContribution"> | string;
    payrollItemId?: Prisma.UuidFilter<"StatutoryContribution"> | string;
    type?: Prisma.EnumStatutoryTypeFilter<"StatutoryContribution"> | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFilter<"StatutoryContribution"> | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    ruleVersion?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    calculationDescription?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"StatutoryContribution"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
};
export type StatutoryContributionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    side?: Prisma.SortOrder;
    wageBase?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    subType?: Prisma.SortOrderInput | Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrderInput | Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    payrollItem?: Prisma.PayrollItemOrderByWithRelationInput;
};
export type StatutoryContributionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.StatutoryContributionWhereInput | Prisma.StatutoryContributionWhereInput[];
    OR?: Prisma.StatutoryContributionWhereInput[];
    NOT?: Prisma.StatutoryContributionWhereInput | Prisma.StatutoryContributionWhereInput[];
    payrollItemId?: Prisma.UuidFilter<"StatutoryContribution"> | string;
    type?: Prisma.EnumStatutoryTypeFilter<"StatutoryContribution"> | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFilter<"StatutoryContribution"> | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    ruleVersion?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    calculationDescription?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"StatutoryContribution"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
}, "id">;
export type StatutoryContributionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    side?: Prisma.SortOrder;
    wageBase?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    subType?: Prisma.SortOrderInput | Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrderInput | Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.StatutoryContributionCountOrderByAggregateInput;
    _avg?: Prisma.StatutoryContributionAvgOrderByAggregateInput;
    _max?: Prisma.StatutoryContributionMaxOrderByAggregateInput;
    _min?: Prisma.StatutoryContributionMinOrderByAggregateInput;
    _sum?: Prisma.StatutoryContributionSumOrderByAggregateInput;
};
export type StatutoryContributionScalarWhereWithAggregatesInput = {
    AND?: Prisma.StatutoryContributionScalarWhereWithAggregatesInput | Prisma.StatutoryContributionScalarWhereWithAggregatesInput[];
    OR?: Prisma.StatutoryContributionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StatutoryContributionScalarWhereWithAggregatesInput | Prisma.StatutoryContributionScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"StatutoryContribution"> | string;
    payrollItemId?: Prisma.UuidWithAggregatesFilter<"StatutoryContribution"> | string;
    type?: Prisma.EnumStatutoryTypeWithAggregatesFilter<"StatutoryContribution"> | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideWithAggregatesFilter<"StatutoryContribution"> | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalWithAggregatesFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalWithAggregatesFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.StringNullableWithAggregatesFilter<"StatutoryContribution"> | string | null;
    ruleVersion?: Prisma.StringNullableWithAggregatesFilter<"StatutoryContribution"> | string | null;
    calculationDescription?: Prisma.StringNullableWithAggregatesFilter<"StatutoryContribution"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"StatutoryContribution"> | Date | string;
};
export type StatutoryContributionCreateInput = {
    id?: string;
    type: $Enums.StatutoryType;
    side: $Enums.ContributionSide;
    wageBase: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: string | null;
    ruleVersion?: string | null;
    calculationDescription?: string | null;
    createdAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutStatutoryContributionsInput;
};
export type StatutoryContributionUncheckedCreateInput = {
    id?: string;
    payrollItemId: string;
    type: $Enums.StatutoryType;
    side: $Enums.ContributionSide;
    wageBase: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: string | null;
    ruleVersion?: string | null;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type StatutoryContributionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFieldUpdateOperationsInput | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutStatutoryContributionsNestedInput;
};
export type StatutoryContributionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFieldUpdateOperationsInput | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StatutoryContributionCreateManyInput = {
    id?: string;
    payrollItemId: string;
    type: $Enums.StatutoryType;
    side: $Enums.ContributionSide;
    wageBase: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: string | null;
    ruleVersion?: string | null;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type StatutoryContributionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFieldUpdateOperationsInput | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StatutoryContributionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFieldUpdateOperationsInput | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StatutoryContributionListRelationFilter = {
    every?: Prisma.StatutoryContributionWhereInput;
    some?: Prisma.StatutoryContributionWhereInput;
    none?: Prisma.StatutoryContributionWhereInput;
};
export type StatutoryContributionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StatutoryContributionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    side?: Prisma.SortOrder;
    wageBase?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    subType?: Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type StatutoryContributionAvgOrderByAggregateInput = {
    wageBase?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type StatutoryContributionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    side?: Prisma.SortOrder;
    wageBase?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    subType?: Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type StatutoryContributionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    side?: Prisma.SortOrder;
    wageBase?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    subType?: Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type StatutoryContributionSumOrderByAggregateInput = {
    wageBase?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type StatutoryContributionCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.StatutoryContributionCreateWithoutPayrollItemInput, Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput> | Prisma.StatutoryContributionCreateWithoutPayrollItemInput[] | Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.StatutoryContributionCreateOrConnectWithoutPayrollItemInput | Prisma.StatutoryContributionCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.StatutoryContributionCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
};
export type StatutoryContributionUncheckedCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.StatutoryContributionCreateWithoutPayrollItemInput, Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput> | Prisma.StatutoryContributionCreateWithoutPayrollItemInput[] | Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.StatutoryContributionCreateOrConnectWithoutPayrollItemInput | Prisma.StatutoryContributionCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.StatutoryContributionCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
};
export type StatutoryContributionUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.StatutoryContributionCreateWithoutPayrollItemInput, Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput> | Prisma.StatutoryContributionCreateWithoutPayrollItemInput[] | Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.StatutoryContributionCreateOrConnectWithoutPayrollItemInput | Prisma.StatutoryContributionCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.StatutoryContributionUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.StatutoryContributionUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.StatutoryContributionCreateManyPayrollItemInputEnvelope;
    set?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
    disconnect?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
    delete?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
    connect?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
    update?: Prisma.StatutoryContributionUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.StatutoryContributionUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.StatutoryContributionUpdateManyWithWhereWithoutPayrollItemInput | Prisma.StatutoryContributionUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.StatutoryContributionScalarWhereInput | Prisma.StatutoryContributionScalarWhereInput[];
};
export type StatutoryContributionUncheckedUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.StatutoryContributionCreateWithoutPayrollItemInput, Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput> | Prisma.StatutoryContributionCreateWithoutPayrollItemInput[] | Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.StatutoryContributionCreateOrConnectWithoutPayrollItemInput | Prisma.StatutoryContributionCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.StatutoryContributionUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.StatutoryContributionUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.StatutoryContributionCreateManyPayrollItemInputEnvelope;
    set?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
    disconnect?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
    delete?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
    connect?: Prisma.StatutoryContributionWhereUniqueInput | Prisma.StatutoryContributionWhereUniqueInput[];
    update?: Prisma.StatutoryContributionUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.StatutoryContributionUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.StatutoryContributionUpdateManyWithWhereWithoutPayrollItemInput | Prisma.StatutoryContributionUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.StatutoryContributionScalarWhereInput | Prisma.StatutoryContributionScalarWhereInput[];
};
export type EnumStatutoryTypeFieldUpdateOperationsInput = {
    set?: $Enums.StatutoryType;
};
export type EnumContributionSideFieldUpdateOperationsInput = {
    set?: $Enums.ContributionSide;
};
export type StatutoryContributionCreateWithoutPayrollItemInput = {
    id?: string;
    type: $Enums.StatutoryType;
    side: $Enums.ContributionSide;
    wageBase: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: string | null;
    ruleVersion?: string | null;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type StatutoryContributionUncheckedCreateWithoutPayrollItemInput = {
    id?: string;
    type: $Enums.StatutoryType;
    side: $Enums.ContributionSide;
    wageBase: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: string | null;
    ruleVersion?: string | null;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type StatutoryContributionCreateOrConnectWithoutPayrollItemInput = {
    where: Prisma.StatutoryContributionWhereUniqueInput;
    create: Prisma.XOR<Prisma.StatutoryContributionCreateWithoutPayrollItemInput, Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput>;
};
export type StatutoryContributionCreateManyPayrollItemInputEnvelope = {
    data: Prisma.StatutoryContributionCreateManyPayrollItemInput | Prisma.StatutoryContributionCreateManyPayrollItemInput[];
    skipDuplicates?: boolean;
};
export type StatutoryContributionUpsertWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.StatutoryContributionWhereUniqueInput;
    update: Prisma.XOR<Prisma.StatutoryContributionUpdateWithoutPayrollItemInput, Prisma.StatutoryContributionUncheckedUpdateWithoutPayrollItemInput>;
    create: Prisma.XOR<Prisma.StatutoryContributionCreateWithoutPayrollItemInput, Prisma.StatutoryContributionUncheckedCreateWithoutPayrollItemInput>;
};
export type StatutoryContributionUpdateWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.StatutoryContributionWhereUniqueInput;
    data: Prisma.XOR<Prisma.StatutoryContributionUpdateWithoutPayrollItemInput, Prisma.StatutoryContributionUncheckedUpdateWithoutPayrollItemInput>;
};
export type StatutoryContributionUpdateManyWithWhereWithoutPayrollItemInput = {
    where: Prisma.StatutoryContributionScalarWhereInput;
    data: Prisma.XOR<Prisma.StatutoryContributionUpdateManyMutationInput, Prisma.StatutoryContributionUncheckedUpdateManyWithoutPayrollItemInput>;
};
export type StatutoryContributionScalarWhereInput = {
    AND?: Prisma.StatutoryContributionScalarWhereInput | Prisma.StatutoryContributionScalarWhereInput[];
    OR?: Prisma.StatutoryContributionScalarWhereInput[];
    NOT?: Prisma.StatutoryContributionScalarWhereInput | Prisma.StatutoryContributionScalarWhereInput[];
    id?: Prisma.UuidFilter<"StatutoryContribution"> | string;
    payrollItemId?: Prisma.UuidFilter<"StatutoryContribution"> | string;
    type?: Prisma.EnumStatutoryTypeFilter<"StatutoryContribution"> | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFilter<"StatutoryContribution"> | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"StatutoryContribution"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    ruleVersion?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    calculationDescription?: Prisma.StringNullableFilter<"StatutoryContribution"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"StatutoryContribution"> | Date | string;
};
export type StatutoryContributionCreateManyPayrollItemInput = {
    id?: string;
    type: $Enums.StatutoryType;
    side: $Enums.ContributionSide;
    wageBase: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: string | null;
    ruleVersion?: string | null;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type StatutoryContributionUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFieldUpdateOperationsInput | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StatutoryContributionUncheckedUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFieldUpdateOperationsInput | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StatutoryContributionUncheckedUpdateManyWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    side?: Prisma.EnumContributionSideFieldUpdateOperationsInput | $Enums.ContributionSide;
    wageBase?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    subType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    ruleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type StatutoryContributionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    type?: boolean;
    side?: boolean;
    wageBase?: boolean;
    rate?: boolean;
    amount?: boolean;
    subType?: boolean;
    ruleVersion?: boolean;
    calculationDescription?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["statutoryContribution"]>;
export type StatutoryContributionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    type?: boolean;
    side?: boolean;
    wageBase?: boolean;
    rate?: boolean;
    amount?: boolean;
    subType?: boolean;
    ruleVersion?: boolean;
    calculationDescription?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["statutoryContribution"]>;
export type StatutoryContributionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    type?: boolean;
    side?: boolean;
    wageBase?: boolean;
    rate?: boolean;
    amount?: boolean;
    subType?: boolean;
    ruleVersion?: boolean;
    calculationDescription?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["statutoryContribution"]>;
export type StatutoryContributionSelectScalar = {
    id?: boolean;
    payrollItemId?: boolean;
    type?: boolean;
    side?: boolean;
    wageBase?: boolean;
    rate?: boolean;
    amount?: boolean;
    subType?: boolean;
    ruleVersion?: boolean;
    calculationDescription?: boolean;
    createdAt?: boolean;
};
export type StatutoryContributionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "payrollItemId" | "type" | "side" | "wageBase" | "rate" | "amount" | "subType" | "ruleVersion" | "calculationDescription" | "createdAt", ExtArgs["result"]["statutoryContribution"]>;
export type StatutoryContributionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type StatutoryContributionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type StatutoryContributionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type $StatutoryContributionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "StatutoryContribution";
    objects: {
        payrollItem: Prisma.$PayrollItemPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        payrollItemId: string;
        type: $Enums.StatutoryType;
        side: $Enums.ContributionSide;
        wageBase: runtime.Decimal;
        rate: runtime.Decimal;
        amount: runtime.Decimal;
        subType: string | null;
        ruleVersion: string | null;
        calculationDescription: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["statutoryContribution"]>;
    composites: {};
};
export type StatutoryContributionGetPayload<S extends boolean | null | undefined | StatutoryContributionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload, S>;
export type StatutoryContributionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StatutoryContributionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StatutoryContributionCountAggregateInputType | true;
};
export interface StatutoryContributionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['StatutoryContribution'];
        meta: {
            name: 'StatutoryContribution';
        };
    };
    findUnique<T extends StatutoryContributionFindUniqueArgs>(args: Prisma.SelectSubset<T, StatutoryContributionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StatutoryContributionClient<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StatutoryContributionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StatutoryContributionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StatutoryContributionClient<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StatutoryContributionFindFirstArgs>(args?: Prisma.SelectSubset<T, StatutoryContributionFindFirstArgs<ExtArgs>>): Prisma.Prisma__StatutoryContributionClient<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StatutoryContributionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StatutoryContributionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StatutoryContributionClient<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StatutoryContributionFindManyArgs>(args?: Prisma.SelectSubset<T, StatutoryContributionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StatutoryContributionCreateArgs>(args: Prisma.SelectSubset<T, StatutoryContributionCreateArgs<ExtArgs>>): Prisma.Prisma__StatutoryContributionClient<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StatutoryContributionCreateManyArgs>(args?: Prisma.SelectSubset<T, StatutoryContributionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StatutoryContributionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StatutoryContributionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StatutoryContributionDeleteArgs>(args: Prisma.SelectSubset<T, StatutoryContributionDeleteArgs<ExtArgs>>): Prisma.Prisma__StatutoryContributionClient<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StatutoryContributionUpdateArgs>(args: Prisma.SelectSubset<T, StatutoryContributionUpdateArgs<ExtArgs>>): Prisma.Prisma__StatutoryContributionClient<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StatutoryContributionDeleteManyArgs>(args?: Prisma.SelectSubset<T, StatutoryContributionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StatutoryContributionUpdateManyArgs>(args: Prisma.SelectSubset<T, StatutoryContributionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StatutoryContributionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StatutoryContributionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StatutoryContributionUpsertArgs>(args: Prisma.SelectSubset<T, StatutoryContributionUpsertArgs<ExtArgs>>): Prisma.Prisma__StatutoryContributionClient<runtime.Types.Result.GetResult<Prisma.$StatutoryContributionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StatutoryContributionCountArgs>(args?: Prisma.Subset<T, StatutoryContributionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StatutoryContributionCountAggregateOutputType> : number>;
    aggregate<T extends StatutoryContributionAggregateArgs>(args: Prisma.Subset<T, StatutoryContributionAggregateArgs>): Prisma.PrismaPromise<GetStatutoryContributionAggregateType<T>>;
    groupBy<T extends StatutoryContributionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StatutoryContributionGroupByArgs['orderBy'];
    } : {
        orderBy?: StatutoryContributionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StatutoryContributionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStatutoryContributionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StatutoryContributionFieldRefs;
}
export interface Prisma__StatutoryContributionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    payrollItem<T extends Prisma.PayrollItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollItemDefaultArgs<ExtArgs>>): Prisma.Prisma__PayrollItemClient<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StatutoryContributionFieldRefs {
    readonly id: Prisma.FieldRef<"StatutoryContribution", 'String'>;
    readonly payrollItemId: Prisma.FieldRef<"StatutoryContribution", 'String'>;
    readonly type: Prisma.FieldRef<"StatutoryContribution", 'StatutoryType'>;
    readonly side: Prisma.FieldRef<"StatutoryContribution", 'ContributionSide'>;
    readonly wageBase: Prisma.FieldRef<"StatutoryContribution", 'Decimal'>;
    readonly rate: Prisma.FieldRef<"StatutoryContribution", 'Decimal'>;
    readonly amount: Prisma.FieldRef<"StatutoryContribution", 'Decimal'>;
    readonly subType: Prisma.FieldRef<"StatutoryContribution", 'String'>;
    readonly ruleVersion: Prisma.FieldRef<"StatutoryContribution", 'String'>;
    readonly calculationDescription: Prisma.FieldRef<"StatutoryContribution", 'String'>;
    readonly createdAt: Prisma.FieldRef<"StatutoryContribution", 'DateTime'>;
}
export type StatutoryContributionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    where: Prisma.StatutoryContributionWhereUniqueInput;
};
export type StatutoryContributionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    where: Prisma.StatutoryContributionWhereUniqueInput;
};
export type StatutoryContributionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    where?: Prisma.StatutoryContributionWhereInput;
    orderBy?: Prisma.StatutoryContributionOrderByWithRelationInput | Prisma.StatutoryContributionOrderByWithRelationInput[];
    cursor?: Prisma.StatutoryContributionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StatutoryContributionScalarFieldEnum | Prisma.StatutoryContributionScalarFieldEnum[];
};
export type StatutoryContributionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    where?: Prisma.StatutoryContributionWhereInput;
    orderBy?: Prisma.StatutoryContributionOrderByWithRelationInput | Prisma.StatutoryContributionOrderByWithRelationInput[];
    cursor?: Prisma.StatutoryContributionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StatutoryContributionScalarFieldEnum | Prisma.StatutoryContributionScalarFieldEnum[];
};
export type StatutoryContributionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    where?: Prisma.StatutoryContributionWhereInput;
    orderBy?: Prisma.StatutoryContributionOrderByWithRelationInput | Prisma.StatutoryContributionOrderByWithRelationInput[];
    cursor?: Prisma.StatutoryContributionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StatutoryContributionScalarFieldEnum | Prisma.StatutoryContributionScalarFieldEnum[];
};
export type StatutoryContributionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StatutoryContributionCreateInput, Prisma.StatutoryContributionUncheckedCreateInput>;
};
export type StatutoryContributionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StatutoryContributionCreateManyInput | Prisma.StatutoryContributionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StatutoryContributionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    data: Prisma.StatutoryContributionCreateManyInput | Prisma.StatutoryContributionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StatutoryContributionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StatutoryContributionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StatutoryContributionUpdateInput, Prisma.StatutoryContributionUncheckedUpdateInput>;
    where: Prisma.StatutoryContributionWhereUniqueInput;
};
export type StatutoryContributionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StatutoryContributionUpdateManyMutationInput, Prisma.StatutoryContributionUncheckedUpdateManyInput>;
    where?: Prisma.StatutoryContributionWhereInput;
    limit?: number;
};
export type StatutoryContributionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StatutoryContributionUpdateManyMutationInput, Prisma.StatutoryContributionUncheckedUpdateManyInput>;
    where?: Prisma.StatutoryContributionWhereInput;
    limit?: number;
    include?: Prisma.StatutoryContributionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StatutoryContributionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    where: Prisma.StatutoryContributionWhereUniqueInput;
    create: Prisma.XOR<Prisma.StatutoryContributionCreateInput, Prisma.StatutoryContributionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StatutoryContributionUpdateInput, Prisma.StatutoryContributionUncheckedUpdateInput>;
};
export type StatutoryContributionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
    where: Prisma.StatutoryContributionWhereUniqueInput;
};
export type StatutoryContributionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StatutoryContributionWhereInput;
    limit?: number;
};
export type StatutoryContributionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StatutoryContributionSelect<ExtArgs> | null;
    omit?: Prisma.StatutoryContributionOmit<ExtArgs> | null;
    include?: Prisma.StatutoryContributionInclude<ExtArgs> | null;
};
