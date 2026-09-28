import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EmployeeSalaryComponentModel = runtime.Types.Result.DefaultSelection<Prisma.$EmployeeSalaryComponentPayload>;
export type AggregateEmployeeSalaryComponent = {
    _count: EmployeeSalaryComponentCountAggregateOutputType | null;
    _avg: EmployeeSalaryComponentAvgAggregateOutputType | null;
    _sum: EmployeeSalaryComponentSumAggregateOutputType | null;
    _min: EmployeeSalaryComponentMinAggregateOutputType | null;
    _max: EmployeeSalaryComponentMaxAggregateOutputType | null;
};
export type EmployeeSalaryComponentAvgAggregateOutputType = {
    fixedAmount: runtime.Decimal | null;
    percentage: runtime.Decimal | null;
    displayOrder: number | null;
};
export type EmployeeSalaryComponentSumAggregateOutputType = {
    fixedAmount: runtime.Decimal | null;
    percentage: runtime.Decimal | null;
    displayOrder: number | null;
};
export type EmployeeSalaryComponentMinAggregateOutputType = {
    id: string | null;
    employeeSalaryId: string | null;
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
export type EmployeeSalaryComponentMaxAggregateOutputType = {
    id: string | null;
    employeeSalaryId: string | null;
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
export type EmployeeSalaryComponentCountAggregateOutputType = {
    id: number;
    employeeSalaryId: number;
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
export type EmployeeSalaryComponentAvgAggregateInputType = {
    fixedAmount?: true;
    percentage?: true;
    displayOrder?: true;
};
export type EmployeeSalaryComponentSumAggregateInputType = {
    fixedAmount?: true;
    percentage?: true;
    displayOrder?: true;
};
export type EmployeeSalaryComponentMinAggregateInputType = {
    id?: true;
    employeeSalaryId?: true;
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
export type EmployeeSalaryComponentMaxAggregateInputType = {
    id?: true;
    employeeSalaryId?: true;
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
export type EmployeeSalaryComponentCountAggregateInputType = {
    id?: true;
    employeeSalaryId?: true;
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
export type EmployeeSalaryComponentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    orderBy?: Prisma.EmployeeSalaryComponentOrderByWithRelationInput | Prisma.EmployeeSalaryComponentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EmployeeSalaryComponentCountAggregateInputType;
    _avg?: EmployeeSalaryComponentAvgAggregateInputType;
    _sum?: EmployeeSalaryComponentSumAggregateInputType;
    _min?: EmployeeSalaryComponentMinAggregateInputType;
    _max?: EmployeeSalaryComponentMaxAggregateInputType;
};
export type GetEmployeeSalaryComponentAggregateType<T extends EmployeeSalaryComponentAggregateArgs> = {
    [P in keyof T & keyof AggregateEmployeeSalaryComponent]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEmployeeSalaryComponent[P]> : Prisma.GetScalarType<T[P], AggregateEmployeeSalaryComponent[P]>;
};
export type EmployeeSalaryComponentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    orderBy?: Prisma.EmployeeSalaryComponentOrderByWithAggregationInput | Prisma.EmployeeSalaryComponentOrderByWithAggregationInput[];
    by: Prisma.EmployeeSalaryComponentScalarFieldEnum[] | Prisma.EmployeeSalaryComponentScalarFieldEnum;
    having?: Prisma.EmployeeSalaryComponentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EmployeeSalaryComponentCountAggregateInputType | true;
    _avg?: EmployeeSalaryComponentAvgAggregateInputType;
    _sum?: EmployeeSalaryComponentSumAggregateInputType;
    _min?: EmployeeSalaryComponentMinAggregateInputType;
    _max?: EmployeeSalaryComponentMaxAggregateInputType;
};
export type EmployeeSalaryComponentGroupByOutputType = {
    id: string;
    employeeSalaryId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId: string | null;
    fixedAmount: runtime.Decimal | null;
    percentage: runtime.Decimal | null;
    displayOrder: number;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: EmployeeSalaryComponentCountAggregateOutputType | null;
    _avg: EmployeeSalaryComponentAvgAggregateOutputType | null;
    _sum: EmployeeSalaryComponentSumAggregateOutputType | null;
    _min: EmployeeSalaryComponentMinAggregateOutputType | null;
    _max: EmployeeSalaryComponentMaxAggregateOutputType | null;
};
export type GetEmployeeSalaryComponentGroupByPayload<T extends EmployeeSalaryComponentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EmployeeSalaryComponentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EmployeeSalaryComponentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EmployeeSalaryComponentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EmployeeSalaryComponentGroupByOutputType[P]>;
}>>;
export type EmployeeSalaryComponentWhereInput = {
    AND?: Prisma.EmployeeSalaryComponentWhereInput | Prisma.EmployeeSalaryComponentWhereInput[];
    OR?: Prisma.EmployeeSalaryComponentWhereInput[];
    NOT?: Prisma.EmployeeSalaryComponentWhereInput | Prisma.EmployeeSalaryComponentWhereInput[];
    id?: Prisma.UuidFilter<"EmployeeSalaryComponent"> | string;
    employeeSalaryId?: Prisma.UuidFilter<"EmployeeSalaryComponent"> | string;
    componentId?: Prisma.UuidFilter<"EmployeeSalaryComponent"> | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFilter<"EmployeeSalaryComponent"> | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.UuidNullableFilter<"EmployeeSalaryComponent"> | string | null;
    fixedAmount?: Prisma.DecimalNullableFilter<"EmployeeSalaryComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.DecimalNullableFilter<"EmployeeSalaryComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFilter<"EmployeeSalaryComponent"> | number;
    isActive?: Prisma.BoolFilter<"EmployeeSalaryComponent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeSalaryComponent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeSalaryComponent"> | Date | string;
    employeeSalary?: Prisma.XOR<Prisma.EmployeeSalaryScalarRelationFilter, Prisma.EmployeeSalaryWhereInput>;
    component?: Prisma.XOR<Prisma.SalaryComponentScalarRelationFilter, Prisma.SalaryComponentWhereInput>;
    baseComponent?: Prisma.XOR<Prisma.EmployeeSalaryComponentNullableScalarRelationFilter, Prisma.EmployeeSalaryComponentWhereInput> | null;
    derivedComponents?: Prisma.EmployeeSalaryComponentListRelationFilter;
};
export type EmployeeSalaryComponentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeSalaryId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    calculation?: Prisma.SortOrder;
    baseComponentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    fixedAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    percentage?: Prisma.SortOrderInput | Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employeeSalary?: Prisma.EmployeeSalaryOrderByWithRelationInput;
    component?: Prisma.SalaryComponentOrderByWithRelationInput;
    baseComponent?: Prisma.EmployeeSalaryComponentOrderByWithRelationInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentOrderByRelationAggregateInput;
};
export type EmployeeSalaryComponentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    employeeSalaryId_componentId?: Prisma.EmployeeSalaryComponentEmployeeSalaryIdComponentIdCompoundUniqueInput;
    AND?: Prisma.EmployeeSalaryComponentWhereInput | Prisma.EmployeeSalaryComponentWhereInput[];
    OR?: Prisma.EmployeeSalaryComponentWhereInput[];
    NOT?: Prisma.EmployeeSalaryComponentWhereInput | Prisma.EmployeeSalaryComponentWhereInput[];
    employeeSalaryId?: Prisma.UuidFilter<"EmployeeSalaryComponent"> | string;
    componentId?: Prisma.UuidFilter<"EmployeeSalaryComponent"> | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFilter<"EmployeeSalaryComponent"> | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.UuidNullableFilter<"EmployeeSalaryComponent"> | string | null;
    fixedAmount?: Prisma.DecimalNullableFilter<"EmployeeSalaryComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.DecimalNullableFilter<"EmployeeSalaryComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFilter<"EmployeeSalaryComponent"> | number;
    isActive?: Prisma.BoolFilter<"EmployeeSalaryComponent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeSalaryComponent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeSalaryComponent"> | Date | string;
    employeeSalary?: Prisma.XOR<Prisma.EmployeeSalaryScalarRelationFilter, Prisma.EmployeeSalaryWhereInput>;
    component?: Prisma.XOR<Prisma.SalaryComponentScalarRelationFilter, Prisma.SalaryComponentWhereInput>;
    baseComponent?: Prisma.XOR<Prisma.EmployeeSalaryComponentNullableScalarRelationFilter, Prisma.EmployeeSalaryComponentWhereInput> | null;
    derivedComponents?: Prisma.EmployeeSalaryComponentListRelationFilter;
}, "id" | "employeeSalaryId_componentId">;
export type EmployeeSalaryComponentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeSalaryId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    calculation?: Prisma.SortOrder;
    baseComponentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    fixedAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    percentage?: Prisma.SortOrderInput | Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.EmployeeSalaryComponentCountOrderByAggregateInput;
    _avg?: Prisma.EmployeeSalaryComponentAvgOrderByAggregateInput;
    _max?: Prisma.EmployeeSalaryComponentMaxOrderByAggregateInput;
    _min?: Prisma.EmployeeSalaryComponentMinOrderByAggregateInput;
    _sum?: Prisma.EmployeeSalaryComponentSumOrderByAggregateInput;
};
export type EmployeeSalaryComponentScalarWhereWithAggregatesInput = {
    AND?: Prisma.EmployeeSalaryComponentScalarWhereWithAggregatesInput | Prisma.EmployeeSalaryComponentScalarWhereWithAggregatesInput[];
    OR?: Prisma.EmployeeSalaryComponentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EmployeeSalaryComponentScalarWhereWithAggregatesInput | Prisma.EmployeeSalaryComponentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"EmployeeSalaryComponent"> | string;
    employeeSalaryId?: Prisma.UuidWithAggregatesFilter<"EmployeeSalaryComponent"> | string;
    componentId?: Prisma.UuidWithAggregatesFilter<"EmployeeSalaryComponent"> | string;
    calculation?: Prisma.EnumSalaryCalculationTypeWithAggregatesFilter<"EmployeeSalaryComponent"> | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.UuidNullableWithAggregatesFilter<"EmployeeSalaryComponent"> | string | null;
    fixedAmount?: Prisma.DecimalNullableWithAggregatesFilter<"EmployeeSalaryComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.DecimalNullableWithAggregatesFilter<"EmployeeSalaryComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntWithAggregatesFilter<"EmployeeSalaryComponent"> | number;
    isActive?: Prisma.BoolWithAggregatesFilter<"EmployeeSalaryComponent"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeSalaryComponent"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeSalaryComponent"> | Date | string;
};
export type EmployeeSalaryComponentCreateInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employeeSalary: Prisma.EmployeeSalaryCreateNestedOneWithoutComponentsInput;
    component: Prisma.SalaryComponentCreateNestedOneWithoutEmployeeComponentsInput;
    baseComponent?: Prisma.EmployeeSalaryComponentCreateNestedOneWithoutDerivedComponentsInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentCreateNestedManyWithoutBaseComponentInput;
};
export type EmployeeSalaryComponentUncheckedCreateInput = {
    id?: string;
    employeeSalaryId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    derivedComponents?: Prisma.EmployeeSalaryComponentUncheckedCreateNestedManyWithoutBaseComponentInput;
};
export type EmployeeSalaryComponentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employeeSalary?: Prisma.EmployeeSalaryUpdateOneRequiredWithoutComponentsNestedInput;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutEmployeeComponentsNestedInput;
    baseComponent?: Prisma.EmployeeSalaryComponentUpdateOneWithoutDerivedComponentsNestedInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentUpdateManyWithoutBaseComponentNestedInput;
};
export type EmployeeSalaryComponentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeSalaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    derivedComponents?: Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutBaseComponentNestedInput;
};
export type EmployeeSalaryComponentCreateManyInput = {
    id?: string;
    employeeSalaryId: string;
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
export type EmployeeSalaryComponentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeSalaryComponentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeSalaryId?: Prisma.StringFieldUpdateOperationsInput | string;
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
export type EmployeeSalaryComponentListRelationFilter = {
    every?: Prisma.EmployeeSalaryComponentWhereInput;
    some?: Prisma.EmployeeSalaryComponentWhereInput;
    none?: Prisma.EmployeeSalaryComponentWhereInput;
};
export type EmployeeSalaryComponentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EmployeeSalaryComponentNullableScalarRelationFilter = {
    is?: Prisma.EmployeeSalaryComponentWhereInput | null;
    isNot?: Prisma.EmployeeSalaryComponentWhereInput | null;
};
export type EmployeeSalaryComponentEmployeeSalaryIdComponentIdCompoundUniqueInput = {
    employeeSalaryId: string;
    componentId: string;
};
export type EmployeeSalaryComponentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeSalaryId?: Prisma.SortOrder;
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
export type EmployeeSalaryComponentAvgOrderByAggregateInput = {
    fixedAmount?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
};
export type EmployeeSalaryComponentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeSalaryId?: Prisma.SortOrder;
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
export type EmployeeSalaryComponentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeSalaryId?: Prisma.SortOrder;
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
export type EmployeeSalaryComponentSumOrderByAggregateInput = {
    fixedAmount?: Prisma.SortOrder;
    percentage?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
};
export type EmployeeSalaryComponentCreateNestedManyWithoutComponentInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput> | Prisma.EmployeeSalaryComponentCreateWithoutComponentInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutComponentInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutComponentInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyComponentInputEnvelope;
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
};
export type EmployeeSalaryComponentUncheckedCreateNestedManyWithoutComponentInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput> | Prisma.EmployeeSalaryComponentCreateWithoutComponentInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutComponentInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutComponentInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyComponentInputEnvelope;
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
};
export type EmployeeSalaryComponentUpdateManyWithoutComponentNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput> | Prisma.EmployeeSalaryComponentCreateWithoutComponentInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutComponentInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutComponentInput[];
    upsert?: Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutComponentInput | Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutComponentInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyComponentInputEnvelope;
    set?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutComponentInput | Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutComponentInput[];
    updateMany?: Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutComponentInput | Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutComponentInput[];
    deleteMany?: Prisma.EmployeeSalaryComponentScalarWhereInput | Prisma.EmployeeSalaryComponentScalarWhereInput[];
};
export type EmployeeSalaryComponentUncheckedUpdateManyWithoutComponentNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput> | Prisma.EmployeeSalaryComponentCreateWithoutComponentInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutComponentInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutComponentInput[];
    upsert?: Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutComponentInput | Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutComponentInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyComponentInputEnvelope;
    set?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutComponentInput | Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutComponentInput[];
    updateMany?: Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutComponentInput | Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutComponentInput[];
    deleteMany?: Prisma.EmployeeSalaryComponentScalarWhereInput | Prisma.EmployeeSalaryComponentScalarWhereInput[];
};
export type EmployeeSalaryComponentCreateNestedManyWithoutEmployeeSalaryInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput> | Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyEmployeeSalaryInputEnvelope;
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
};
export type EmployeeSalaryComponentUncheckedCreateNestedManyWithoutEmployeeSalaryInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput> | Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyEmployeeSalaryInputEnvelope;
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
};
export type EmployeeSalaryComponentUpdateManyWithoutEmployeeSalaryNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput> | Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput[];
    upsert?: Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutEmployeeSalaryInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyEmployeeSalaryInputEnvelope;
    set?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutEmployeeSalaryInput[];
    updateMany?: Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutEmployeeSalaryInput[];
    deleteMany?: Prisma.EmployeeSalaryComponentScalarWhereInput | Prisma.EmployeeSalaryComponentScalarWhereInput[];
};
export type EmployeeSalaryComponentUncheckedUpdateManyWithoutEmployeeSalaryNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput> | Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput[];
    upsert?: Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutEmployeeSalaryInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyEmployeeSalaryInputEnvelope;
    set?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutEmployeeSalaryInput[];
    updateMany?: Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutEmployeeSalaryInput | Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutEmployeeSalaryInput[];
    deleteMany?: Prisma.EmployeeSalaryComponentScalarWhereInput | Prisma.EmployeeSalaryComponentScalarWhereInput[];
};
export type EmployeeSalaryComponentCreateNestedOneWithoutDerivedComponentsInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutDerivedComponentsInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutDerivedComponentsInput>;
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutDerivedComponentsInput;
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput;
};
export type EmployeeSalaryComponentCreateNestedManyWithoutBaseComponentInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput> | Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyBaseComponentInputEnvelope;
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
};
export type EmployeeSalaryComponentUncheckedCreateNestedManyWithoutBaseComponentInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput> | Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyBaseComponentInputEnvelope;
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
};
export type EmployeeSalaryComponentUpdateOneWithoutDerivedComponentsNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutDerivedComponentsInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutDerivedComponentsInput>;
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutDerivedComponentsInput;
    upsert?: Prisma.EmployeeSalaryComponentUpsertWithoutDerivedComponentsInput;
    disconnect?: Prisma.EmployeeSalaryComponentWhereInput | boolean;
    delete?: Prisma.EmployeeSalaryComponentWhereInput | boolean;
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateToOneWithWhereWithoutDerivedComponentsInput, Prisma.EmployeeSalaryComponentUpdateWithoutDerivedComponentsInput>, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutDerivedComponentsInput>;
};
export type EmployeeSalaryComponentUpdateManyWithoutBaseComponentNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput> | Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput[];
    upsert?: Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutBaseComponentInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyBaseComponentInputEnvelope;
    set?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutBaseComponentInput[];
    updateMany?: Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutBaseComponentInput[];
    deleteMany?: Prisma.EmployeeSalaryComponentScalarWhereInput | Prisma.EmployeeSalaryComponentScalarWhereInput[];
};
export type EmployeeSalaryComponentUncheckedUpdateManyWithoutBaseComponentNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput> | Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput[] | Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput[];
    connectOrCreate?: Prisma.EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput[];
    upsert?: Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentUpsertWithWhereUniqueWithoutBaseComponentInput[];
    createMany?: Prisma.EmployeeSalaryComponentCreateManyBaseComponentInputEnvelope;
    set?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryComponentWhereUniqueInput | Prisma.EmployeeSalaryComponentWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentUpdateWithWhereUniqueWithoutBaseComponentInput[];
    updateMany?: Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutBaseComponentInput | Prisma.EmployeeSalaryComponentUpdateManyWithWhereWithoutBaseComponentInput[];
    deleteMany?: Prisma.EmployeeSalaryComponentScalarWhereInput | Prisma.EmployeeSalaryComponentScalarWhereInput[];
};
export type EmployeeSalaryComponentCreateWithoutComponentInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employeeSalary: Prisma.EmployeeSalaryCreateNestedOneWithoutComponentsInput;
    baseComponent?: Prisma.EmployeeSalaryComponentCreateNestedOneWithoutDerivedComponentsInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentCreateNestedManyWithoutBaseComponentInput;
};
export type EmployeeSalaryComponentUncheckedCreateWithoutComponentInput = {
    id?: string;
    employeeSalaryId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    derivedComponents?: Prisma.EmployeeSalaryComponentUncheckedCreateNestedManyWithoutBaseComponentInput;
};
export type EmployeeSalaryComponentCreateOrConnectWithoutComponentInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput>;
};
export type EmployeeSalaryComponentCreateManyComponentInputEnvelope = {
    data: Prisma.EmployeeSalaryComponentCreateManyComponentInput | Prisma.EmployeeSalaryComponentCreateManyComponentInput[];
    skipDuplicates?: boolean;
};
export type EmployeeSalaryComponentUpsertWithWhereUniqueWithoutComponentInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateWithoutComponentInput, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutComponentInput>;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutComponentInput>;
};
export type EmployeeSalaryComponentUpdateWithWhereUniqueWithoutComponentInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateWithoutComponentInput, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutComponentInput>;
};
export type EmployeeSalaryComponentUpdateManyWithWhereWithoutComponentInput = {
    where: Prisma.EmployeeSalaryComponentScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateManyMutationInput, Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutComponentInput>;
};
export type EmployeeSalaryComponentScalarWhereInput = {
    AND?: Prisma.EmployeeSalaryComponentScalarWhereInput | Prisma.EmployeeSalaryComponentScalarWhereInput[];
    OR?: Prisma.EmployeeSalaryComponentScalarWhereInput[];
    NOT?: Prisma.EmployeeSalaryComponentScalarWhereInput | Prisma.EmployeeSalaryComponentScalarWhereInput[];
    id?: Prisma.UuidFilter<"EmployeeSalaryComponent"> | string;
    employeeSalaryId?: Prisma.UuidFilter<"EmployeeSalaryComponent"> | string;
    componentId?: Prisma.UuidFilter<"EmployeeSalaryComponent"> | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFilter<"EmployeeSalaryComponent"> | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.UuidNullableFilter<"EmployeeSalaryComponent"> | string | null;
    fixedAmount?: Prisma.DecimalNullableFilter<"EmployeeSalaryComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.DecimalNullableFilter<"EmployeeSalaryComponent"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFilter<"EmployeeSalaryComponent"> | number;
    isActive?: Prisma.BoolFilter<"EmployeeSalaryComponent"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeSalaryComponent"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeSalaryComponent"> | Date | string;
};
export type EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    component: Prisma.SalaryComponentCreateNestedOneWithoutEmployeeComponentsInput;
    baseComponent?: Prisma.EmployeeSalaryComponentCreateNestedOneWithoutDerivedComponentsInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentCreateNestedManyWithoutBaseComponentInput;
};
export type EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput = {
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
    derivedComponents?: Prisma.EmployeeSalaryComponentUncheckedCreateNestedManyWithoutBaseComponentInput;
};
export type EmployeeSalaryComponentCreateOrConnectWithoutEmployeeSalaryInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput>;
};
export type EmployeeSalaryComponentCreateManyEmployeeSalaryInputEnvelope = {
    data: Prisma.EmployeeSalaryComponentCreateManyEmployeeSalaryInput | Prisma.EmployeeSalaryComponentCreateManyEmployeeSalaryInput[];
    skipDuplicates?: boolean;
};
export type EmployeeSalaryComponentUpsertWithWhereUniqueWithoutEmployeeSalaryInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateWithoutEmployeeSalaryInput, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutEmployeeSalaryInput>;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutEmployeeSalaryInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutEmployeeSalaryInput>;
};
export type EmployeeSalaryComponentUpdateWithWhereUniqueWithoutEmployeeSalaryInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateWithoutEmployeeSalaryInput, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutEmployeeSalaryInput>;
};
export type EmployeeSalaryComponentUpdateManyWithWhereWithoutEmployeeSalaryInput = {
    where: Prisma.EmployeeSalaryComponentScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateManyMutationInput, Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutEmployeeSalaryInput>;
};
export type EmployeeSalaryComponentCreateWithoutDerivedComponentsInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employeeSalary: Prisma.EmployeeSalaryCreateNestedOneWithoutComponentsInput;
    component: Prisma.SalaryComponentCreateNestedOneWithoutEmployeeComponentsInput;
    baseComponent?: Prisma.EmployeeSalaryComponentCreateNestedOneWithoutDerivedComponentsInput;
};
export type EmployeeSalaryComponentUncheckedCreateWithoutDerivedComponentsInput = {
    id?: string;
    employeeSalaryId: string;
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
export type EmployeeSalaryComponentCreateOrConnectWithoutDerivedComponentsInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutDerivedComponentsInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutDerivedComponentsInput>;
};
export type EmployeeSalaryComponentCreateWithoutBaseComponentInput = {
    id?: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employeeSalary: Prisma.EmployeeSalaryCreateNestedOneWithoutComponentsInput;
    component: Prisma.SalaryComponentCreateNestedOneWithoutEmployeeComponentsInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentCreateNestedManyWithoutBaseComponentInput;
};
export type EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput = {
    id?: string;
    employeeSalaryId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    derivedComponents?: Prisma.EmployeeSalaryComponentUncheckedCreateNestedManyWithoutBaseComponentInput;
};
export type EmployeeSalaryComponentCreateOrConnectWithoutBaseComponentInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput>;
};
export type EmployeeSalaryComponentCreateManyBaseComponentInputEnvelope = {
    data: Prisma.EmployeeSalaryComponentCreateManyBaseComponentInput | Prisma.EmployeeSalaryComponentCreateManyBaseComponentInput[];
    skipDuplicates?: boolean;
};
export type EmployeeSalaryComponentUpsertWithoutDerivedComponentsInput = {
    update: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateWithoutDerivedComponentsInput, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutDerivedComponentsInput>;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutDerivedComponentsInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutDerivedComponentsInput>;
    where?: Prisma.EmployeeSalaryComponentWhereInput;
};
export type EmployeeSalaryComponentUpdateToOneWithWhereWithoutDerivedComponentsInput = {
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateWithoutDerivedComponentsInput, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutDerivedComponentsInput>;
};
export type EmployeeSalaryComponentUpdateWithoutDerivedComponentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employeeSalary?: Prisma.EmployeeSalaryUpdateOneRequiredWithoutComponentsNestedInput;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutEmployeeComponentsNestedInput;
    baseComponent?: Prisma.EmployeeSalaryComponentUpdateOneWithoutDerivedComponentsNestedInput;
};
export type EmployeeSalaryComponentUncheckedUpdateWithoutDerivedComponentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeSalaryId?: Prisma.StringFieldUpdateOperationsInput | string;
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
export type EmployeeSalaryComponentUpsertWithWhereUniqueWithoutBaseComponentInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateWithoutBaseComponentInput, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutBaseComponentInput>;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateWithoutBaseComponentInput, Prisma.EmployeeSalaryComponentUncheckedCreateWithoutBaseComponentInput>;
};
export type EmployeeSalaryComponentUpdateWithWhereUniqueWithoutBaseComponentInput = {
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateWithoutBaseComponentInput, Prisma.EmployeeSalaryComponentUncheckedUpdateWithoutBaseComponentInput>;
};
export type EmployeeSalaryComponentUpdateManyWithWhereWithoutBaseComponentInput = {
    where: Prisma.EmployeeSalaryComponentScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateManyMutationInput, Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutBaseComponentInput>;
};
export type EmployeeSalaryComponentCreateManyComponentInput = {
    id?: string;
    employeeSalaryId: string;
    calculation: $Enums.SalaryCalculationType;
    baseComponentId?: string | null;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeSalaryComponentUpdateWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employeeSalary?: Prisma.EmployeeSalaryUpdateOneRequiredWithoutComponentsNestedInput;
    baseComponent?: Prisma.EmployeeSalaryComponentUpdateOneWithoutDerivedComponentsNestedInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentUpdateManyWithoutBaseComponentNestedInput;
};
export type EmployeeSalaryComponentUncheckedUpdateWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeSalaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    derivedComponents?: Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutBaseComponentNestedInput;
};
export type EmployeeSalaryComponentUncheckedUpdateManyWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeSalaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    baseComponentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeSalaryComponentCreateManyEmployeeSalaryInput = {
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
export type EmployeeSalaryComponentUpdateWithoutEmployeeSalaryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutEmployeeComponentsNestedInput;
    baseComponent?: Prisma.EmployeeSalaryComponentUpdateOneWithoutDerivedComponentsNestedInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentUpdateManyWithoutBaseComponentNestedInput;
};
export type EmployeeSalaryComponentUncheckedUpdateWithoutEmployeeSalaryInput = {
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
    derivedComponents?: Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutBaseComponentNestedInput;
};
export type EmployeeSalaryComponentUncheckedUpdateManyWithoutEmployeeSalaryInput = {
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
export type EmployeeSalaryComponentCreateManyBaseComponentInput = {
    id?: string;
    employeeSalaryId: string;
    componentId: string;
    calculation: $Enums.SalaryCalculationType;
    fixedAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: number;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeSalaryComponentUpdateWithoutBaseComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employeeSalary?: Prisma.EmployeeSalaryUpdateOneRequiredWithoutComponentsNestedInput;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutEmployeeComponentsNestedInput;
    derivedComponents?: Prisma.EmployeeSalaryComponentUpdateManyWithoutBaseComponentNestedInput;
};
export type EmployeeSalaryComponentUncheckedUpdateWithoutBaseComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeSalaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    derivedComponents?: Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutBaseComponentNestedInput;
};
export type EmployeeSalaryComponentUncheckedUpdateManyWithoutBaseComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeSalaryId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    calculation?: Prisma.EnumSalaryCalculationTypeFieldUpdateOperationsInput | $Enums.SalaryCalculationType;
    fixedAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    percentage?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeSalaryComponentCountOutputType = {
    derivedComponents: number;
};
export type EmployeeSalaryComponentCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    derivedComponents?: boolean | EmployeeSalaryComponentCountOutputTypeCountDerivedComponentsArgs;
};
export type EmployeeSalaryComponentCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentCountOutputTypeSelect<ExtArgs> | null;
};
export type EmployeeSalaryComponentCountOutputTypeCountDerivedComponentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryComponentWhereInput;
};
export type EmployeeSalaryComponentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeSalaryId?: boolean;
    componentId?: boolean;
    calculation?: boolean;
    baseComponentId?: boolean;
    fixedAmount?: boolean;
    percentage?: boolean;
    displayOrder?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employeeSalary?: boolean | Prisma.EmployeeSalaryDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.EmployeeSalaryComponent$baseComponentArgs<ExtArgs>;
    derivedComponents?: boolean | Prisma.EmployeeSalaryComponent$derivedComponentsArgs<ExtArgs>;
    _count?: boolean | Prisma.EmployeeSalaryComponentCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["employeeSalaryComponent"]>;
export type EmployeeSalaryComponentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeSalaryId?: boolean;
    componentId?: boolean;
    calculation?: boolean;
    baseComponentId?: boolean;
    fixedAmount?: boolean;
    percentage?: boolean;
    displayOrder?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employeeSalary?: boolean | Prisma.EmployeeSalaryDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.EmployeeSalaryComponent$baseComponentArgs<ExtArgs>;
}, ExtArgs["result"]["employeeSalaryComponent"]>;
export type EmployeeSalaryComponentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeSalaryId?: boolean;
    componentId?: boolean;
    calculation?: boolean;
    baseComponentId?: boolean;
    fixedAmount?: boolean;
    percentage?: boolean;
    displayOrder?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employeeSalary?: boolean | Prisma.EmployeeSalaryDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.EmployeeSalaryComponent$baseComponentArgs<ExtArgs>;
}, ExtArgs["result"]["employeeSalaryComponent"]>;
export type EmployeeSalaryComponentSelectScalar = {
    id?: boolean;
    employeeSalaryId?: boolean;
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
export type EmployeeSalaryComponentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeSalaryId" | "componentId" | "calculation" | "baseComponentId" | "fixedAmount" | "percentage" | "displayOrder" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["employeeSalaryComponent"]>;
export type EmployeeSalaryComponentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employeeSalary?: boolean | Prisma.EmployeeSalaryDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.EmployeeSalaryComponent$baseComponentArgs<ExtArgs>;
    derivedComponents?: boolean | Prisma.EmployeeSalaryComponent$derivedComponentsArgs<ExtArgs>;
    _count?: boolean | Prisma.EmployeeSalaryComponentCountOutputTypeDefaultArgs<ExtArgs>;
};
export type EmployeeSalaryComponentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employeeSalary?: boolean | Prisma.EmployeeSalaryDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.EmployeeSalaryComponent$baseComponentArgs<ExtArgs>;
};
export type EmployeeSalaryComponentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employeeSalary?: boolean | Prisma.EmployeeSalaryDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
    baseComponent?: boolean | Prisma.EmployeeSalaryComponent$baseComponentArgs<ExtArgs>;
};
export type $EmployeeSalaryComponentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EmployeeSalaryComponent";
    objects: {
        employeeSalary: Prisma.$EmployeeSalaryPayload<ExtArgs>;
        component: Prisma.$SalaryComponentPayload<ExtArgs>;
        baseComponent: Prisma.$EmployeeSalaryComponentPayload<ExtArgs> | null;
        derivedComponents: Prisma.$EmployeeSalaryComponentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeSalaryId: string;
        componentId: string;
        calculation: $Enums.SalaryCalculationType;
        baseComponentId: string | null;
        fixedAmount: runtime.Decimal | null;
        percentage: runtime.Decimal | null;
        displayOrder: number;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["employeeSalaryComponent"]>;
    composites: {};
};
export type EmployeeSalaryComponentGetPayload<S extends boolean | null | undefined | EmployeeSalaryComponentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload, S>;
export type EmployeeSalaryComponentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EmployeeSalaryComponentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EmployeeSalaryComponentCountAggregateInputType | true;
};
export interface EmployeeSalaryComponentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EmployeeSalaryComponent'];
        meta: {
            name: 'EmployeeSalaryComponent';
        };
    };
    findUnique<T extends EmployeeSalaryComponentFindUniqueArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryComponentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EmployeeSalaryComponentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryComponentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EmployeeSalaryComponentFindFirstArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryComponentFindFirstArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EmployeeSalaryComponentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryComponentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EmployeeSalaryComponentFindManyArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryComponentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EmployeeSalaryComponentCreateArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryComponentCreateArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EmployeeSalaryComponentCreateManyArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryComponentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EmployeeSalaryComponentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryComponentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EmployeeSalaryComponentDeleteArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryComponentDeleteArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EmployeeSalaryComponentUpdateArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryComponentUpdateArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EmployeeSalaryComponentDeleteManyArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryComponentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EmployeeSalaryComponentUpdateManyArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryComponentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EmployeeSalaryComponentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryComponentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EmployeeSalaryComponentUpsertArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryComponentUpsertArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EmployeeSalaryComponentCountArgs>(args?: Prisma.Subset<T, EmployeeSalaryComponentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EmployeeSalaryComponentCountAggregateOutputType> : number>;
    aggregate<T extends EmployeeSalaryComponentAggregateArgs>(args: Prisma.Subset<T, EmployeeSalaryComponentAggregateArgs>): Prisma.PrismaPromise<GetEmployeeSalaryComponentAggregateType<T>>;
    groupBy<T extends EmployeeSalaryComponentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EmployeeSalaryComponentGroupByArgs['orderBy'];
    } : {
        orderBy?: EmployeeSalaryComponentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EmployeeSalaryComponentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmployeeSalaryComponentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EmployeeSalaryComponentFieldRefs;
}
export interface Prisma__EmployeeSalaryComponentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employeeSalary<T extends Prisma.EmployeeSalaryDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeSalaryDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    component<T extends Prisma.SalaryComponentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryComponentDefaultArgs<ExtArgs>>): Prisma.Prisma__SalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryComponentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    baseComponent<T extends Prisma.EmployeeSalaryComponent$baseComponentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeSalaryComponent$baseComponentArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    derivedComponents<T extends Prisma.EmployeeSalaryComponent$derivedComponentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeSalaryComponent$derivedComponentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EmployeeSalaryComponentFieldRefs {
    readonly id: Prisma.FieldRef<"EmployeeSalaryComponent", 'String'>;
    readonly employeeSalaryId: Prisma.FieldRef<"EmployeeSalaryComponent", 'String'>;
    readonly componentId: Prisma.FieldRef<"EmployeeSalaryComponent", 'String'>;
    readonly calculation: Prisma.FieldRef<"EmployeeSalaryComponent", 'SalaryCalculationType'>;
    readonly baseComponentId: Prisma.FieldRef<"EmployeeSalaryComponent", 'String'>;
    readonly fixedAmount: Prisma.FieldRef<"EmployeeSalaryComponent", 'Decimal'>;
    readonly percentage: Prisma.FieldRef<"EmployeeSalaryComponent", 'Decimal'>;
    readonly displayOrder: Prisma.FieldRef<"EmployeeSalaryComponent", 'Int'>;
    readonly isActive: Prisma.FieldRef<"EmployeeSalaryComponent", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"EmployeeSalaryComponent", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"EmployeeSalaryComponent", 'DateTime'>;
}
export type EmployeeSalaryComponentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
};
export type EmployeeSalaryComponentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
};
export type EmployeeSalaryComponentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    orderBy?: Prisma.EmployeeSalaryComponentOrderByWithRelationInput | Prisma.EmployeeSalaryComponentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeSalaryComponentScalarFieldEnum | Prisma.EmployeeSalaryComponentScalarFieldEnum[];
};
export type EmployeeSalaryComponentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    orderBy?: Prisma.EmployeeSalaryComponentOrderByWithRelationInput | Prisma.EmployeeSalaryComponentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeSalaryComponentScalarFieldEnum | Prisma.EmployeeSalaryComponentScalarFieldEnum[];
};
export type EmployeeSalaryComponentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    orderBy?: Prisma.EmployeeSalaryComponentOrderByWithRelationInput | Prisma.EmployeeSalaryComponentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeSalaryComponentScalarFieldEnum | Prisma.EmployeeSalaryComponentScalarFieldEnum[];
};
export type EmployeeSalaryComponentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateInput, Prisma.EmployeeSalaryComponentUncheckedCreateInput>;
};
export type EmployeeSalaryComponentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EmployeeSalaryComponentCreateManyInput | Prisma.EmployeeSalaryComponentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EmployeeSalaryComponentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    data: Prisma.EmployeeSalaryComponentCreateManyInput | Prisma.EmployeeSalaryComponentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.EmployeeSalaryComponentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type EmployeeSalaryComponentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateInput, Prisma.EmployeeSalaryComponentUncheckedUpdateInput>;
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
};
export type EmployeeSalaryComponentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateManyMutationInput, Prisma.EmployeeSalaryComponentUncheckedUpdateManyInput>;
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    limit?: number;
};
export type EmployeeSalaryComponentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateManyMutationInput, Prisma.EmployeeSalaryComponentUncheckedUpdateManyInput>;
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    limit?: number;
    include?: Prisma.EmployeeSalaryComponentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type EmployeeSalaryComponentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryComponentCreateInput, Prisma.EmployeeSalaryComponentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EmployeeSalaryComponentUpdateInput, Prisma.EmployeeSalaryComponentUncheckedUpdateInput>;
};
export type EmployeeSalaryComponentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where: Prisma.EmployeeSalaryComponentWhereUniqueInput;
};
export type EmployeeSalaryComponentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    limit?: number;
};
export type EmployeeSalaryComponent$baseComponentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where?: Prisma.EmployeeSalaryComponentWhereInput;
};
export type EmployeeSalaryComponent$derivedComponentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
    where?: Prisma.EmployeeSalaryComponentWhereInput;
    orderBy?: Prisma.EmployeeSalaryComponentOrderByWithRelationInput | Prisma.EmployeeSalaryComponentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeSalaryComponentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeSalaryComponentScalarFieldEnum | Prisma.EmployeeSalaryComponentScalarFieldEnum[];
};
export type EmployeeSalaryComponentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryComponentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryComponentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryComponentInclude<ExtArgs> | null;
};
