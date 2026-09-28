import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SalaryStructureComponentModel = runtime.Types.Result.DefaultSelection<Prisma.$SalaryStructureComponentPayload>;
export type AggregateSalaryStructureComponent = {
    _count: SalaryStructureComponentCountAggregateOutputType | null;
    _avg: SalaryStructureComponentAvgAggregateOutputType | null;
    _sum: SalaryStructureComponentSumAggregateOutputType | null;
    _min: SalaryStructureComponentMinAggregateOutputType | null;
    _max: SalaryStructureComponentMaxAggregateOutputType | null;
};
export type SalaryStructureComponentAvgAggregateOutputType = {
    fixedAmount: runtime.Decimal | null;
    percentage: runtime.Decimal | null;
    displayOrder: number | null;
};
export type SalaryStructureComponentSumAggregateOutputType = {
    fixedAmount: runtime.Decimal | null;
    percentage: runtime.Decimal | null;
    displayOrder: number | null;
};
export type SalaryStructureComponentMinAggregateOutputType = {
    id: string | null;
    salaryStructureId: string | null;
    componentId: string | null;
    calculation: $Enums.SalaryCalculationType | null;
    baseComponentId: string | null;
    fixedAmount: runtime.Decimal | null;
    percentage: runtime.Decimal | null;
    displayOrder: number | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SalaryStructureComponentMaxAggregateOutputType = {
    id: string | null;
    salaryStructureId: string | null;
    componentId: string | null;
    calculation: $Enums.SalaryCalculationType | null;
    baseComponentId: string | null;
    fixedAmount: runtime.Decimal | null;
    percentage: runtime.Decimal | null;
    displayOrder: number | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SalaryStructureComponentCountAggregateOutputType = {
    id: number;
    salaryStructureId: number;
    componentId: number;
    calculation: number;
    baseComponentId: number;
    fixedAmount: number;
    percentage: number;
    displayOrder: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SalaryStructureComponentAvgAggregateInputType = {
    fixedAmount?: true;
    percentage?: true;
    displayOrder?: true;
};
export type SalaryStructureComponentSumAggregateInputType = {
    fixedAmount?: true;
    percentage?: true;
    displayOrder?: true;
};
export type SalaryStructureComponentMinAggregateInputType = {
    id?: true;
    salaryStructureId?: true;
    componentId?: true;
    calculation?: true;
    baseComponentId?: true;
    fixedAmount?: true;
    percentage?: true;
    displayOrder?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SalaryStructureComponentMaxAggregateInputType = {
    id?: true;
    salaryStructureId?: true;
    componentId?: true;
    calculation?: true;
    baseComponentId?: true;
    fixedAmount?: true;
    percentage?: true;
    displayOrder?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SalaryStructureComponentCountAggregateInputType = {
    id?: true;
    salaryStructureId?: true;
    componentId?: true;
    calculation?: true;
    baseComponentId?: true;
    fixedAmount?: true;
    percentage?: true;
    displayOrder?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SalaryStructureComponentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryStructureComponentWhereInput;
    orderBy?: Prisma.SalaryStructureComponentOrderByWithRelationInput | Prisma.SalaryStructureComponentOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SalaryStructureComponentCountAggregateInputType;
    _avg?: SalaryStructureComponentAvgAggregateInputType;
    _sum?: SalaryStructureComponentSumAggregateInputType;
    _min?: SalaryStructureComponentMinAggregateInputType;
    _max?: SalaryStructureComponentMaxAggregateInputType;
};
export type GetSalaryStructureComponentAggregateType<T extends SalaryStructureComponentAggregateArgs> = {
    [P in keyof T & keyof AggregateSalaryStructureComponent]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSalaryStructureComponent[P]> : Prisma.GetScalarType<T[P], AggregateSalaryStructureComponent[P]>;
};
export type SalaryStructureComponentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryStructureComponentWhereInput;
    orderBy?: Prisma.SalaryStructureComponentOrderByWithAggregationInput | Prisma.SalaryStructureComponentOrderByWithAggregationInput[];
    by: Prisma.SalaryStructureComponentScalarFieldEnum[] | Prisma.SalaryStructureComponentScalarFieldEnum;
    having?: Prisma.SalaryStructureComponentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SalaryStructureComponentCountAggregateInputType | true;
    _avg?: SalaryStructureComponentAvgAggregateInputType;
    _sum?: SalaryStructureComponentSumAggregateInputType;
    _min?: SalaryStructureComponentMinAggregateInputType;
    _max?: SalaryStructureComponentMaxAggregateInputType;
};
export type SalaryStructureComponentGroupByOutputType = {
    id: string;
    salaryStructureId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId: string | null;
    fixedAmount: runtime.Decimal | null;
    percentage: runtime.Decimal | null;
    displayOrder: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: SalaryStructureComponentCountAggregateOutputType | null;
    _avg: SalaryStructureComponentAvgAggregateOutputType | null;
    _sum: SalaryStructureComponentSumAggregateOutputType | null;
    _min: SalaryStructureComponentMinAggregateOutputType | null;
    _max: SalaryStructureComponentMaxAggregateOutputType | null;
};
export type GetSalaryStructureComponentGroupByPayload<T extends SalaryStructureComponentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SalaryStructureComponentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SalaryStructureComponentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SalaryStructureComponentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SalaryStructureComponentGroupByOutputType[P]>;
}>>;
export type SalaryStructureComponentWhereInput = {
    AND?: Prisma.SalaryStructureComponentWhereInput | Prisma.SalaryStructureComponentWhereInput[];
    OR?: Prisma.SalaryStructureComponentWhereInput[];
    NOT?: Prisma.SalaryStructureComponentWhereInput | Prisma.SalaryStructureComponentWhereInput[];
    id?: Prisma.UuidFilter<"SalaryStructureComponent"> | string;
    salaryStructureId?: Prisma.UuidFilter<"SalaryStructureComponent"> | string;
    componentId?: Prisma.UuidFilter<"SalaryStructureComponent"> | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFilter<"SalaryStructureComponent"> | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.UuidNullableFilter<"SalaryStructureComponent"> | string | null;
    fixedAmount?: Prisma.DecimalNullableFilter<"SalaryStructureComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.DecimalNullableFilter<"SalaryStructureComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFilter<"SalaryStructureComponent"> | number;
    isActive?: Prisma.BoolFilter<"SalaryStructureComponent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"SalaryStructureComponent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SalaryStructureComponent"> | Date | string;
    salaryStructure?: Prisma.XOR<Prisma.SalaryStructureScalarRelationFilter, Prisma.SalaryStructureWhereInput>;
    component?: Prisma.XOR<Prisma.SalaryComponentScalarRelationFilter, Prisma.SalaryComponentWhereInput>;
    baseComponent?: Prisma.XOR<Prisma.SalaryStructureComponentNullableScalarRelationFilter, Prisma.SalaryStructureComponentWhereInput> | null;
    derivedComponents?: Prisma.SalaryStructureComponentListRelationFilter;
};
export type SalaryStructureComponentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    calculation?: Prisma.SortOrder;
    baseComponentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    fixedAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    percentage?: Prisma.SortOrderInput | Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    salaryStructure?: Prisma.SalaryStructureOrderByWithRelationInput;
    component?: Prisma.SalaryComponentOrderByWithRelationInput;
    baseComponent?: Prisma.SalaryStructureComponentOrderByWithRelationInput;
    derivedComponents?: Prisma.SalaryStructureComponentOrderByRelationAggregateInput;
};
export type SalaryStructureComponentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    salaryStructureId_componentId?: Prisma.SalaryStructureComponentSalaryStructureIdComponentIdCompoundUniqueInput;
    AND?: Prisma.SalaryStructureComponentWhereInput | Prisma.SalaryStructureComponentWhereInput[];
    OR?: Prisma.SalaryStructureComponentWhereInput[];
    NOT?: Prisma.SalaryStructureComponentWhereInput | Prisma.SalaryStructureComponentWhereInput[];
    salaryStructureId?: Prisma.UuidFilter<"SalaryStructureComponent"> | string;
    componentId?: Prisma.UuidFilter<"SalaryStructureComponent"> | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFilter<"SalaryStructureComponent"> | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.UuidNullableFilter<"SalaryStructureComponent"> | string | null;
    fixedAmount?: Prisma.DecimalNullableFilter<"SalaryStructureComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.DecimalNullableFilter<"SalaryStructureComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFilter<"SalaryStructureComponent"> | number;
    isActive?: Prisma.BoolFilter<"SalaryStructureComponent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"SalaryStructureComponent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SalaryStructureComponent"> | Date | string;
    salaryStructure?: Prisma.XOR<Prisma.SalaryStructureScalarRelationFilter, Prisma.SalaryStructureWhereInput>;
    component?: Prisma.XOR<Prisma.SalaryComponentScalarRelationFilter, Prisma.SalaryComponentWhereInput>;
    baseComponent?: Prisma.XOR<Prisma.SalaryStructureComponentNullableScalarRelationFilter, Prisma.SalaryStructureComponentWhereInput> | null;
    derivedComponents?: Prisma.SalaryStructureComponentListRelationFilter;
}, "id" | "salaryStructureId_componentId">;
export type SalaryStructureComponentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    calculation?: Prisma.SortOrder;
    baseComponentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    fixedAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    percentage?: Prisma.SortOrderInput | Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SalaryStructureComponentCountOrderByAggregateInput;
    _avg?: Prisma.SalaryStructureComponentAvgOrderByAggregateInput;
    _max?: Prisma.SalaryStructureComponentMaxOrderByAggregateInput;
    _min?: Prisma.SalaryStructureComponentMinOrderByAggregateInput;
    _sum?: Prisma.SalaryStructureComponentSumOrderByAggregateInput;
};
export type SalaryStructureComponentScalarWhereWithAggregatesInput = {
    AND?: Prisma.SalaryStructureComponentScalarWhereWithAggregatesInput | Prisma.SalaryStructureComponentScalarWhereWithAggregatesInput[];
    OR?: Prisma.SalaryStructureComponentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SalaryStructureComponentScalarWhereWithAggregatesInput | Prisma.SalaryStructureComponentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"SalaryStructureComponent"> | string;
    salaryStructureId?: Prisma.UuidWithAggregatesFilter<"SalaryStructureComponent"> | string;
    componentId?: Prisma.UuidWithAggregatesFilter<"SalaryStructureComponent"> | string;
    calculation?: Prisma.EnumSalaryCalculationTypeWithAggregatesFilter<"SalaryStructureComponent"> | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.UuidNullableWithAggregatesFilter<"SalaryStructureComponent"> | string | null;
    fixedAmount?: Prisma.DecimalNullableWithAggregatesFilter<"SalaryStructureComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.DecimalNullableWithAggregatesFilter<"SalaryStructureComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntWithAggregatesFilter<"SalaryStructureComponent"> | number;
    isActive?: Prisma.BoolWithAggregatesFilter<"SalaryStructureComponent"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SalaryStructureComponent"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SalaryStructureComponent"> | Date | string;
};
export type SalaryStructureComponentCreateInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    salaryStructure: Prisma.SalaryStructureCreateNestedOneWithoutComponentsInput;
    component: Prisma.SalaryComponentCreateNestedOneWithoutStructureComponentsInput;
    baseComponent?: Prisma.SalaryStructureComponentCreateNestedOneWithoutDerivedComponentsInput;
    derivedComponents?: Prisma.SalaryStructureComponentCreateNestedManyWithoutBaseComponentInput;
};
export type SalaryStructureComponentUncheckedCreateInput = {
    id?: string;
    salaryStructureId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    derivedComponents?: Prisma.SalaryStructureComponentUncheckedCreateNestedManyWithoutBaseComponentInput;
};
export type SalaryStructureComponentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    salaryStructure?: Prisma.SalaryStructureUpdateOneRequiredWithoutComponentsNestedInput;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutStructureComponentsNestedInput;
    baseComponent?: Prisma.SalaryStructureComponentUpdateOneWithoutDerivedComponentsNestedInput;
    derivedComponents?: Prisma.SalaryStructureComponentUpdateManyWithoutBaseComponentNestedInput;
};
export type SalaryStructureComponentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    derivedComponents?: Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutBaseComponentNestedInput;
};
export type SalaryStructureComponentCreateManyInput = {
    id?: string;
    salaryStructureId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SalaryStructureComponentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryStructureComponentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryStructureComponentListRelationFilter = {
    every?: Prisma.SalaryStructureComponentWhereInput;
    some?: Prisma.SalaryStructureComponentWhereInput;
    none?: Prisma.SalaryStructureComponentWhereInput;
};
export type SalaryStructureComponentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SalaryStructureComponentNullableScalarRelationFilter = {
    is?: Prisma.SalaryStructureComponentWhereInput | null;
    isNot?: Prisma.SalaryStructureComponentWhereInput | null;
};
export type SalaryStructureComponentSalaryStructureIdComponentIdCompoundUniqueInput = {
    salaryStructureId: string;
    componentId: string;
};
export type SalaryStructureComponentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    calculation?: Prisma.SortOrder;
    baseComponentId?: Prisma.SortOrder;
    fixedAmount?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SalaryStructureComponentAvgOrderByAggregateInput = {
    fixedAmount?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
};
export type SalaryStructureComponentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    calculation?: Prisma.SortOrder;
    baseComponentId?: Prisma.SortOrder;
    fixedAmount?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SalaryStructureComponentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    calculation?: Prisma.SortOrder;
    baseComponentId?: Prisma.SortOrder;
    fixedAmount?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SalaryStructureComponentSumOrderByAggregateInput = {
    fixedAmount?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
};
export type SalaryStructureComponentCreateNestedManyWithoutComponentInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput> | Prisma.SalaryStructureComponentCreateWithoutComponentInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutComponentInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutComponentInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManyComponentInputEnvelope;
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
};
export type SalaryStructureComponentUncheckedCreateNestedManyWithoutComponentInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput> | Prisma.SalaryStructureComponentCreateWithoutComponentInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutComponentInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutComponentInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManyComponentInputEnvelope;
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
};
export type SalaryStructureComponentUpdateManyWithoutComponentNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput> | Prisma.SalaryStructureComponentCreateWithoutComponentInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutComponentInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutComponentInput[];
    upsert?: Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutComponentInput | Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutComponentInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManyComponentInputEnvelope;
    set?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    disconnect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    delete?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    update?: Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutComponentInput | Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutComponentInput[];
    updateMany?: Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutComponentInput | Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutComponentInput[];
    deleteMany?: Prisma.SalaryStructureComponentScalarWhereInput | Prisma.SalaryStructureComponentScalarWhereInput[];
};
export type SalaryStructureComponentUncheckedUpdateManyWithoutComponentNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput> | Prisma.SalaryStructureComponentCreateWithoutComponentInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutComponentInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutComponentInput[];
    upsert?: Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutComponentInput | Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutComponentInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManyComponentInputEnvelope;
    set?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    disconnect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    delete?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    update?: Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutComponentInput | Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutComponentInput[];
    updateMany?: Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutComponentInput | Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutComponentInput[];
    deleteMany?: Prisma.SalaryStructureComponentScalarWhereInput | Prisma.SalaryStructureComponentScalarWhereInput[];
};
export type SalaryStructureComponentCreateNestedManyWithoutSalaryStructureInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput> | Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManySalaryStructureInputEnvelope;
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
};
export type SalaryStructureComponentUncheckedCreateNestedManyWithoutSalaryStructureInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput> | Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManySalaryStructureInputEnvelope;
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
};
export type SalaryStructureComponentUpdateManyWithoutSalaryStructureNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput> | Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput[];
    upsert?: Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutSalaryStructureInput | Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutSalaryStructureInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManySalaryStructureInputEnvelope;
    set?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    disconnect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    delete?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    update?: Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutSalaryStructureInput | Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutSalaryStructureInput[];
    updateMany?: Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutSalaryStructureInput | Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutSalaryStructureInput[];
    deleteMany?: Prisma.SalaryStructureComponentScalarWhereInput | Prisma.SalaryStructureComponentScalarWhereInput[];
};
export type SalaryStructureComponentUncheckedUpdateManyWithoutSalaryStructureNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput> | Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput[];
    upsert?: Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutSalaryStructureInput | Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutSalaryStructureInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManySalaryStructureInputEnvelope;
    set?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    disconnect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    delete?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    update?: Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutSalaryStructureInput | Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutSalaryStructureInput[];
    updateMany?: Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutSalaryStructureInput | Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutSalaryStructureInput[];
    deleteMany?: Prisma.SalaryStructureComponentScalarWhereInput | Prisma.SalaryStructureComponentScalarWhereInput[];
};
export type SalaryStructureComponentCreateNestedOneWithoutDerivedComponentsInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutDerivedComponentsInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutDerivedComponentsInput>;
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutDerivedComponentsInput;
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput;
};
export type SalaryStructureComponentCreateNestedManyWithoutBaseComponentInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput> | Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManyBaseComponentInputEnvelope;
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
};
export type SalaryStructureComponentUncheckedCreateNestedManyWithoutBaseComponentInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput> | Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManyBaseComponentInputEnvelope;
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
};
export type EnumSalaryCalculationTypeFieldUpdateOperationsInput = {
    set?: $Enums.SalaryCalculationType;
};
export type NullableDecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type SalaryStructureComponentUpdateOneWithoutDerivedComponentsNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutDerivedComponentsInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutDerivedComponentsInput>;
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutDerivedComponentsInput;
    upsert?: Prisma.SalaryStructureComponentUpsertWithoutDerivedComponentsInput;
    disconnect?: Prisma.SalaryStructureComponentWhereInput | boolean;
    delete?: Prisma.SalaryStructureComponentWhereInput | boolean;
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SalaryStructureComponentUpdateToOneWithWhereWithoutDerivedComponentsInput, Prisma.SalaryStructureComponentUpdateWithoutDerivedComponentsInput>, Prisma.SalaryStructureComponentUncheckedUpdateWithoutDerivedComponentsInput>;
};
export type SalaryStructureComponentUpdateManyWithoutBaseComponentNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput> | Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput[];
    upsert?: Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutBaseComponentInput | Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutBaseComponentInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManyBaseComponentInputEnvelope;
    set?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    disconnect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    delete?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    update?: Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutBaseComponentInput | Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutBaseComponentInput[];
    updateMany?: Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutBaseComponentInput | Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutBaseComponentInput[];
    deleteMany?: Prisma.SalaryStructureComponentScalarWhereInput | Prisma.SalaryStructureComponentScalarWhereInput[];
};
export type SalaryStructureComponentUncheckedUpdateManyWithoutBaseComponentNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput> | Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput[] | Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput[];
    connectOrCreate?: Prisma.SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput | Prisma.SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput[];
    upsert?: Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutBaseComponentInput | Prisma.SalaryStructureComponentUpsertWithWhereUniqueWithoutBaseComponentInput[];
    createMany?: Prisma.SalaryStructureComponentCreateManyBaseComponentInputEnvelope;
    set?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    disconnect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    delete?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    connect?: Prisma.SalaryStructureComponentWhereUniqueInput | Prisma.SalaryStructureComponentWhereUniqueInput[];
    update?: Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutBaseComponentInput | Prisma.SalaryStructureComponentUpdateWithWhereUniqueWithoutBaseComponentInput[];
    updateMany?: Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutBaseComponentInput | Prisma.SalaryStructureComponentUpdateManyWithWhereWithoutBaseComponentInput[];
    deleteMany?: Prisma.SalaryStructureComponentScalarWhereInput | Prisma.SalaryStructureComponentScalarWhereInput[];
};
export type SalaryStructureComponentCreateWithoutComponentInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    salaryStructure: Prisma.SalaryStructureCreateNestedOneWithoutComponentsInput;
    baseComponent?: Prisma.SalaryStructureComponentCreateNestedOneWithoutDerivedComponentsInput;
    derivedComponents?: Prisma.SalaryStructureComponentCreateNestedManyWithoutBaseComponentInput;
};
export type SalaryStructureComponentUncheckedCreateWithoutComponentInput = {
    id?: string;
    salaryStructureId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    derivedComponents?: Prisma.SalaryStructureComponentUncheckedCreateNestedManyWithoutBaseComponentInput;
};
export type SalaryStructureComponentCreateOrConnectWithoutComponentInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput>;
};
export type SalaryStructureComponentCreateManyComponentInputEnvelope = {
    data: Prisma.SalaryStructureComponentCreateManyComponentInput | Prisma.SalaryStructureComponentCreateManyComponentInput[];
    skipDuplicates?: boolean;
};
export type SalaryStructureComponentUpsertWithWhereUniqueWithoutComponentInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    update: Prisma.XOR<Prisma.SalaryStructureComponentUpdateWithoutComponentInput, Prisma.SalaryStructureComponentUncheckedUpdateWithoutComponentInput>;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutComponentInput>;
};
export type SalaryStructureComponentUpdateWithWhereUniqueWithoutComponentInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateWithoutComponentInput, Prisma.SalaryStructureComponentUncheckedUpdateWithoutComponentInput>;
};
export type SalaryStructureComponentUpdateManyWithWhereWithoutComponentInput = {
    where: Prisma.SalaryStructureComponentScalarWhereInput;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateManyMutationInput, Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutComponentInput>;
};
export type SalaryStructureComponentScalarWhereInput = {
    AND?: Prisma.SalaryStructureComponentScalarWhereInput | Prisma.SalaryStructureComponentScalarWhereInput[];
    OR?: Prisma.SalaryStructureComponentScalarWhereInput[];
    NOT?: Prisma.SalaryStructureComponentScalarWhereInput | Prisma.SalaryStructureComponentScalarWhereInput[];
    id?: Prisma.UuidFilter<"SalaryStructureComponent"> | string;
    salaryStructureId?: Prisma.UuidFilter<"SalaryStructureComponent"> | string;
    componentId?: Prisma.UuidFilter<"SalaryStructureComponent"> | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFilter<"SalaryStructureComponent"> | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.UuidNullableFilter<"SalaryStructureComponent"> | string | null;
    fixedAmount?: Prisma.DecimalNullableFilter<"SalaryStructureComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.DecimalNullableFilter<"SalaryStructureComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFilter<"SalaryStructureComponent"> | number;
    isActive?: Prisma.BoolFilter<"SalaryStructureComponent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"SalaryStructureComponent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SalaryStructureComponent"> | Date | string;
};
export type SalaryStructureComponentCreateWithoutSalaryStructureInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    component: Prisma.SalaryComponentCreateNestedOneWithoutStructureComponentsInput;
    baseComponent?: Prisma.SalaryStructureComponentCreateNestedOneWithoutDerivedComponentsInput;
    derivedComponents?: Prisma.SalaryStructureComponentCreateNestedManyWithoutBaseComponentInput;
};
export type SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput = {
    id?: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    derivedComponents?: Prisma.SalaryStructureComponentUncheckedCreateNestedManyWithoutBaseComponentInput;
};
export type SalaryStructureComponentCreateOrConnectWithoutSalaryStructureInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput>;
};
export type SalaryStructureComponentCreateManySalaryStructureInputEnvelope = {
    data: Prisma.SalaryStructureComponentCreateManySalaryStructureInput | Prisma.SalaryStructureComponentCreateManySalaryStructureInput[];
    skipDuplicates?: boolean;
};
export type SalaryStructureComponentUpsertWithWhereUniqueWithoutSalaryStructureInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    update: Prisma.XOR<Prisma.SalaryStructureComponentUpdateWithoutSalaryStructureInput, Prisma.SalaryStructureComponentUncheckedUpdateWithoutSalaryStructureInput>;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutSalaryStructureInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutSalaryStructureInput>;
};
export type SalaryStructureComponentUpdateWithWhereUniqueWithoutSalaryStructureInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateWithoutSalaryStructureInput, Prisma.SalaryStructureComponentUncheckedUpdateWithoutSalaryStructureInput>;
};
export type SalaryStructureComponentUpdateManyWithWhereWithoutSalaryStructureInput = {
    where: Prisma.SalaryStructureComponentScalarWhereInput;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateManyMutationInput, Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutSalaryStructureInput>;
};
export type SalaryStructureComponentCreateWithoutDerivedComponentsInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    salaryStructure: Prisma.SalaryStructureCreateNestedOneWithoutComponentsInput;
    component: Prisma.SalaryComponentCreateNestedOneWithoutStructureComponentsInput;
    baseComponent?: Prisma.SalaryStructureComponentCreateNestedOneWithoutDerivedComponentsInput;
};
export type SalaryStructureComponentUncheckedCreateWithoutDerivedComponentsInput = {
    id?: string;
    salaryStructureId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SalaryStructureComponentCreateOrConnectWithoutDerivedComponentsInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutDerivedComponentsInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutDerivedComponentsInput>;
};
export type SalaryStructureComponentCreateWithoutBaseComponentInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    salaryStructure: Prisma.SalaryStructureCreateNestedOneWithoutComponentsInput;
    component: Prisma.SalaryComponentCreateNestedOneWithoutStructureComponentsInput;
    derivedComponents?: Prisma.SalaryStructureComponentCreateNestedManyWithoutBaseComponentInput;
};
export type SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput = {
    id?: string;
    salaryStructureId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    derivedComponents?: Prisma.SalaryStructureComponentUncheckedCreateNestedManyWithoutBaseComponentInput;
};
export type SalaryStructureComponentCreateOrConnectWithoutBaseComponentInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput>;
};
export type SalaryStructureComponentCreateManyBaseComponentInputEnvelope = {
    data: Prisma.SalaryStructureComponentCreateManyBaseComponentInput | Prisma.SalaryStructureComponentCreateManyBaseComponentInput[];
    skipDuplicates?: boolean;
};
export type SalaryStructureComponentUpsertWithoutDerivedComponentsInput = {
    update: Prisma.XOR<Prisma.SalaryStructureComponentUpdateWithoutDerivedComponentsInput, Prisma.SalaryStructureComponentUncheckedUpdateWithoutDerivedComponentsInput>;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutDerivedComponentsInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutDerivedComponentsInput>;
    where?: Prisma.SalaryStructureComponentWhereInput;
};
export type SalaryStructureComponentUpdateToOneWithWhereWithoutDerivedComponentsInput = {
    where?: Prisma.SalaryStructureComponentWhereInput;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateWithoutDerivedComponentsInput, Prisma.SalaryStructureComponentUncheckedUpdateWithoutDerivedComponentsInput>;
};
export type SalaryStructureComponentUpdateWithoutDerivedComponentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    salaryStructure?: Prisma.SalaryStructureUpdateOneRequiredWithoutComponentsNestedInput;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutStructureComponentsNestedInput;
    baseComponent?: Prisma.SalaryStructureComponentUpdateOneWithoutDerivedComponentsNestedInput;
};
export type SalaryStructureComponentUncheckedUpdateWithoutDerivedComponentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryStructureComponentUpsertWithWhereUniqueWithoutBaseComponentInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    update: Prisma.XOR<Prisma.SalaryStructureComponentUpdateWithoutBaseComponentInput, Prisma.SalaryStructureComponentUncheckedUpdateWithoutBaseComponentInput>;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateWithoutBaseComponentInput, Prisma.SalaryStructureComponentUncheckedCreateWithoutBaseComponentInput>;
};
export type SalaryStructureComponentUpdateWithWhereUniqueWithoutBaseComponentInput = {
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateWithoutBaseComponentInput, Prisma.SalaryStructureComponentUncheckedUpdateWithoutBaseComponentInput>;
};
export type SalaryStructureComponentUpdateManyWithWhereWithoutBaseComponentInput = {
    where: Prisma.SalaryStructureComponentScalarWhereInput;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateManyMutationInput, Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutBaseComponentInput>;
};
export type SalaryStructureComponentCreateManyComponentInput = {
    id?: string;
    salaryStructureId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SalaryStructureComponentUpdateWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    salaryStructure?: Prisma.SalaryStructureUpdateOneRequiredWithoutComponentsNestedInput;
    baseComponent?: Prisma.SalaryStructureComponentUpdateOneWithoutDerivedComponentsNestedInput;
    derivedComponents?: Prisma.SalaryStructureComponentUpdateManyWithoutBaseComponentNestedInput;
};
export type SalaryStructureComponentUncheckedUpdateWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    derivedComponents?: Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutBaseComponentNestedInput;
};
export type SalaryStructureComponentUncheckedUpdateManyWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryStructureComponentCreateManySalaryStructureInput = {
    id?: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SalaryStructureComponentUpdateWithoutSalaryStructureInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutStructureComponentsNestedInput;
    baseComponent?: Prisma.SalaryStructureComponentUpdateOneWithoutDerivedComponentsNestedInput;
    derivedComponents?: Prisma.SalaryStructureComponentUpdateManyWithoutBaseComponentNestedInput;
};
export type SalaryStructureComponentUncheckedUpdateWithoutSalaryStructureInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    derivedComponents?: Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutBaseComponentNestedInput;
};
export type SalaryStructureComponentUncheckedUpdateManyWithoutSalaryStructureInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryStructureComponentCreateManyBaseComponentInput = {
    id?: string;
    salaryStructureId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SalaryStructureComponentUpdateWithoutBaseComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    salaryStructure?: Prisma.SalaryStructureUpdateOneRequiredWithoutComponentsNestedInput;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutStructureComponentsNestedInput;
    derivedComponents?: Prisma.SalaryStructureComponentUpdateManyWithoutBaseComponentNestedInput;
};
export type SalaryStructureComponentUncheckedUpdateWithoutBaseComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    derivedComponents?: Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutBaseComponentNestedInput;
};
export type SalaryStructureComponentUncheckedUpdateManyWithoutBaseComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryStructureComponentCountOutputType = {
    derivedComponents: number;
};
export type SalaryStructureComponentCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    derivedComponents?: boolean | SalaryStructureComponentCountOutputTypeCountDerivedComponentsArgs;
};
export type SalaryStructureComponentCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentCountOutputTypeSelect<ExtArgs> | null;
};
export type SalaryStructureComponentCountOutputTypeCountDerivedComponentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryStructureComponentWhereInput;
};
export type SalaryStructureComponentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    salaryStructureId?: boolean;
    componentId?: boolean;
    calculation?: boolean;
    baseComponentId?: boolean;
    fixedAmount?: boolean;
    percentage?: boolean;
    displayOrder?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.SalaryStructureComponent$baseComponentArgs<ExtArgs>;
    derivedComponents?: boolean | Prisma.SalaryStructureComponent$derivedComponentsArgs<ExtArgs>;
    _count?: boolean | Prisma.SalaryStructureComponentCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["salaryStructureComponent"]>;
export type SalaryStructureComponentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    salaryStructureId?: boolean;
    componentId?: boolean;
    calculation?: boolean;
    baseComponentId?: boolean;
    fixedAmount?: boolean;
    percentage?: boolean;
    displayOrder?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.SalaryStructureComponent$baseComponentArgs<ExtArgs>;
}, ExtArgs["result"]["salaryStructureComponent"]>;
export type SalaryStructureComponentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    salaryStructureId?: boolean;
    componentId?: boolean;
    calculation?: boolean;
    baseComponentId?: boolean;
    fixedAmount?: boolean;
    percentage?: boolean;
    displayOrder?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.SalaryStructureComponent$baseComponentArgs<ExtArgs>;
}, ExtArgs["result"]["salaryStructureComponent"]>;
export type SalaryStructureComponentSelectScalar = {
    id?: boolean;
    salaryStructureId?: boolean;
    componentId?: boolean;
    calculation?: boolean;
    baseComponentId?: boolean;
    fixedAmount?: boolean;
    percentage?: boolean;
    displayOrder?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SalaryStructureComponentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "salaryStructureId" | "componentId" | "calculation" | "baseComponentId" | "fixedAmount" | "percentage" | "displayOrder" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["salaryStructureComponent"]>;
export type SalaryStructureComponentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.SalaryStructureComponent$baseComponentArgs<ExtArgs>;
    derivedComponents?: boolean | Prisma.SalaryStructureComponent$derivedComponentsArgs<ExtArgs>;
    _count?: boolean | Prisma.SalaryStructureComponentCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SalaryStructureComponentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.SalaryStructureComponent$baseComponentArgs<ExtArgs>;
};
export type SalaryStructureComponentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.SalaryStructureComponent$baseComponentArgs<ExtArgs>;
};
export type $SalaryStructureComponentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SalaryStructureComponent";
    objects: {
        salaryStructure: Prisma.$SalaryStructurePayload<ExtArgs>;
        component: Prisma.$SalaryComponentPayload<ExtArgs>;
        baseComponent: Prisma.$SalaryStructureComponentPayload<ExtArgs> | null;
        derivedComponents: Prisma.$SalaryStructureComponentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        salaryStructureId: string;
        componentId: string;
        calculation: $Enums.SalaryCalculationType;
        baseComponentId: string | null;
        fixedAmount: runtime.Decimal | null;
        percentage: runtime.Decimal | null;
        displayOrder: number;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["salaryStructureComponent"]>;
    composites: {};
};
export type SalaryStructureComponentGetPayload<S extends boolean | null | undefined | SalaryStructureComponentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload, S>;
export type SalaryStructureComponentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SalaryStructureComponentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SalaryStructureComponentCountAggregateInputType | true;
};
export interface SalaryStructureComponentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SalaryStructureComponent'];
        meta: {
            name: 'SalaryStructureComponent';
        };
    };
    findUnique<T extends SalaryStructureComponentFindUniqueArgs>(args: Prisma.SelectSubset<T, SalaryStructureComponentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SalaryStructureComponentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SalaryStructureComponentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SalaryStructureComponentFindFirstArgs>(args?: Prisma.SelectSubset<T, SalaryStructureComponentFindFirstArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SalaryStructureComponentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SalaryStructureComponentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SalaryStructureComponentFindManyArgs>(args?: Prisma.SelectSubset<T, SalaryStructureComponentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SalaryStructureComponentCreateArgs>(args: Prisma.SelectSubset<T, SalaryStructureComponentCreateArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SalaryStructureComponentCreateManyArgs>(args?: Prisma.SelectSubset<T, SalaryStructureComponentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SalaryStructureComponentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SalaryStructureComponentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SalaryStructureComponentDeleteArgs>(args: Prisma.SelectSubset<T, SalaryStructureComponentDeleteArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SalaryStructureComponentUpdateArgs>(args: Prisma.SelectSubset<T, SalaryStructureComponentUpdateArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SalaryStructureComponentDeleteManyArgs>(args?: Prisma.SelectSubset<T, SalaryStructureComponentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SalaryStructureComponentUpdateManyArgs>(args: Prisma.SelectSubset<T, SalaryStructureComponentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SalaryStructureComponentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SalaryStructureComponentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SalaryStructureComponentUpsertArgs>(args: Prisma.SelectSubset<T, SalaryStructureComponentUpsertArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SalaryStructureComponentCountArgs>(args?: Prisma.Subset<T, SalaryStructureComponentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SalaryStructureComponentCountAggregateOutputType> : number>;
    aggregate<T extends SalaryStructureComponentAggregateArgs>(args: Prisma.Subset<T, SalaryStructureComponentAggregateArgs>): Prisma.PrismaPromise<GetSalaryStructureComponentAggregateType<T>>;
    groupBy<T extends SalaryStructureComponentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SalaryStructureComponentGroupByArgs['orderBy'];
    } : {
        orderBy?: SalaryStructureComponentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SalaryStructureComponentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSalaryStructureComponentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SalaryStructureComponentFieldRefs;
}
export interface Prisma__SalaryStructureComponentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    salaryStructure<T extends Prisma.SalaryStructureDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryStructureDefaultArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    component<T extends Prisma.SalaryComponentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryComponentDefaultArgs<ExtArgs>>): Prisma.Prisma__SalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryComponentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    baseComponent<T extends Prisma.SalaryStructureComponent$baseComponentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryStructureComponent$baseComponentArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    derivedComponents<T extends Prisma.SalaryStructureComponent$derivedComponentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryStructureComponent$derivedComponentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SalaryStructureComponentFieldRefs {
    readonly id: Prisma.FieldRef<"SalaryStructureComponent", 'String'>;
    readonly salaryStructureId: Prisma.FieldRef<"SalaryStructureComponent", 'String'>;
    readonly componentId: Prisma.FieldRef<"SalaryStructureComponent", 'String'>;
    readonly calculation: Prisma.FieldRef<"SalaryStructureComponent", 'SalaryCalculationType'>;
    readonly baseComponentId: Prisma.FieldRef<"SalaryStructureComponent", 'String'>;
    readonly fixedAmount: Prisma.FieldRef<"SalaryStructureComponent", 'Decimal'>;
    readonly percentage: Prisma.FieldRef<"SalaryStructureComponent", 'Decimal'>;
    readonly displayOrder: Prisma.FieldRef<"SalaryStructureComponent", 'Int'>;
    readonly isActive: Prisma.FieldRef<"SalaryStructureComponent", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"SalaryStructureComponent", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SalaryStructureComponent", 'DateTime'>;
}
export type SalaryStructureComponentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
};
export type SalaryStructureComponentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
};
export type SalaryStructureComponentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where?: Prisma.SalaryStructureComponentWhereInput;
    orderBy?: Prisma.SalaryStructureComponentOrderByWithRelationInput | Prisma.SalaryStructureComponentOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryStructureComponentScalarFieldEnum | Prisma.SalaryStructureComponentScalarFieldEnum[];
};
export type SalaryStructureComponentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where?: Prisma.SalaryStructureComponentWhereInput;
    orderBy?: Prisma.SalaryStructureComponentOrderByWithRelationInput | Prisma.SalaryStructureComponentOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryStructureComponentScalarFieldEnum | Prisma.SalaryStructureComponentScalarFieldEnum[];
};
export type SalaryStructureComponentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where?: Prisma.SalaryStructureComponentWhereInput;
    orderBy?: Prisma.SalaryStructureComponentOrderByWithRelationInput | Prisma.SalaryStructureComponentOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryStructureComponentScalarFieldEnum | Prisma.SalaryStructureComponentScalarFieldEnum[];
};
export type SalaryStructureComponentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryStructureComponentCreateInput, Prisma.SalaryStructureComponentUncheckedCreateInput>;
};
export type SalaryStructureComponentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SalaryStructureComponentCreateManyInput | Prisma.SalaryStructureComponentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SalaryStructureComponentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    data: Prisma.SalaryStructureComponentCreateManyInput | Prisma.SalaryStructureComponentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SalaryStructureComponentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SalaryStructureComponentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateInput, Prisma.SalaryStructureComponentUncheckedUpdateInput>;
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
};
export type SalaryStructureComponentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateManyMutationInput, Prisma.SalaryStructureComponentUncheckedUpdateManyInput>;
    where?: Prisma.SalaryStructureComponentWhereInput;
    limit?: number;
};
export type SalaryStructureComponentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryStructureComponentUpdateManyMutationInput, Prisma.SalaryStructureComponentUncheckedUpdateManyInput>;
    where?: Prisma.SalaryStructureComponentWhereInput;
    limit?: number;
    include?: Prisma.SalaryStructureComponentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SalaryStructureComponentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryStructureComponentCreateInput, Prisma.SalaryStructureComponentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SalaryStructureComponentUpdateInput, Prisma.SalaryStructureComponentUncheckedUpdateInput>;
};
export type SalaryStructureComponentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where: Prisma.SalaryStructureComponentWhereUniqueInput;
};
export type SalaryStructureComponentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryStructureComponentWhereInput;
    limit?: number;
};
export type SalaryStructureComponent$baseComponentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where?: Prisma.SalaryStructureComponentWhereInput;
};
export type SalaryStructureComponent$derivedComponentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
    where?: Prisma.SalaryStructureComponentWhereInput;
    orderBy?: Prisma.SalaryStructureComponentOrderByWithRelationInput | Prisma.SalaryStructureComponentOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryStructureComponentScalarFieldEnum | Prisma.SalaryStructureComponentScalarFieldEnum[];
};
export type SalaryStructureComponentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureComponentSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureComponentOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureComponentInclude<ExtArgs> | null;
};
