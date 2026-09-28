import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SalaryStructureModel = runtime.Types.Result.DefaultSelection<Prisma.$SalaryStructurePayload>;
export type AggregateSalaryStructure = {
    _count: SalaryStructureCountAggregateOutputType | null;
    _min: SalaryStructureMinAggregateOutputType | null;
    _max: SalaryStructureMaxAggregateOutputType | null;
};
export type SalaryStructureMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    isActive: boolean | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SalaryStructureMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    isActive: boolean | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SalaryStructureCountAggregateOutputType = {
    id: number;
    name: number;
    code: number;
    description: number;
    isActive: number;
    effectiveFrom: number;
    effectiveTo: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SalaryStructureMinAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SalaryStructureMaxAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SalaryStructureCountAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SalaryStructureAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryStructureWhereInput;
    orderBy?: Prisma.SalaryStructureOrderByWithRelationInput | Prisma.SalaryStructureOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SalaryStructureCountAggregateInputType;
    _min?: SalaryStructureMinAggregateInputType;
    _max?: SalaryStructureMaxAggregateInputType;
};
export type GetSalaryStructureAggregateType<T extends SalaryStructureAggregateArgs> = {
    [P in keyof T & keyof AggregateSalaryStructure]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSalaryStructure[P]> : Prisma.GetScalarType<T[P], AggregateSalaryStructure[P]>;
};
export type SalaryStructureGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryStructureWhereInput;
    orderBy?: Prisma.SalaryStructureOrderByWithAggregationInput | Prisma.SalaryStructureOrderByWithAggregationInput[];
    by: Prisma.SalaryStructureScalarFieldEnum[] | Prisma.SalaryStructureScalarFieldEnum;
    having?: Prisma.SalaryStructureScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SalaryStructureCountAggregateInputType | true;
    _min?: SalaryStructureMinAggregateInputType;
    _max?: SalaryStructureMaxAggregateInputType;
};
export type SalaryStructureGroupByOutputType = {
    id: string;
    name: string;
    code: string;
    description: string | null;
    isActive: boolean;
    effectiveFrom: Date;
    effectiveTo: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: SalaryStructureCountAggregateOutputType | null;
    _min: SalaryStructureMinAggregateOutputType | null;
    _max: SalaryStructureMaxAggregateOutputType | null;
};
export type GetSalaryStructureGroupByPayload<T extends SalaryStructureGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SalaryStructureGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SalaryStructureGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SalaryStructureGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SalaryStructureGroupByOutputType[P]>;
}>>;
export type SalaryStructureWhereInput = {
    AND?: Prisma.SalaryStructureWhereInput | Prisma.SalaryStructureWhereInput[];
    OR?: Prisma.SalaryStructureWhereInput[];
    NOT?: Prisma.SalaryStructureWhereInput | Prisma.SalaryStructureWhereInput[];
    id?: Prisma.UuidFilter<"SalaryStructure"> | string;
    name?: Prisma.StringFilter<"SalaryStructure"> | string;
    code?: Prisma.StringFilter<"SalaryStructure"> | string;
    description?: Prisma.StringNullableFilter<"SalaryStructure"> | string | null;
    isActive?: Prisma.BoolFilter<"SalaryStructure"> | boolean;
    effectiveFrom?: Prisma.DateTimeFilter<"SalaryStructure"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"SalaryStructure"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"SalaryStructure"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SalaryStructure"> | Date | string;
    components?: Prisma.SalaryStructureComponentListRelationFilter;
    employeeSalaries?: Prisma.EmployeeSalaryListRelationFilter;
};
export type SalaryStructureOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    components?: Prisma.SalaryStructureComponentOrderByRelationAggregateInput;
    employeeSalaries?: Prisma.EmployeeSalaryOrderByRelationAggregateInput;
};
export type SalaryStructureWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.SalaryStructureWhereInput | Prisma.SalaryStructureWhereInput[];
    OR?: Prisma.SalaryStructureWhereInput[];
    NOT?: Prisma.SalaryStructureWhereInput | Prisma.SalaryStructureWhereInput[];
    name?: Prisma.StringFilter<"SalaryStructure"> | string;
    description?: Prisma.StringNullableFilter<"SalaryStructure"> | string | null;
    isActive?: Prisma.BoolFilter<"SalaryStructure"> | boolean;
    effectiveFrom?: Prisma.DateTimeFilter<"SalaryStructure"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"SalaryStructure"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"SalaryStructure"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SalaryStructure"> | Date | string;
    components?: Prisma.SalaryStructureComponentListRelationFilter;
    employeeSalaries?: Prisma.EmployeeSalaryListRelationFilter;
}, "id" | "code">;
export type SalaryStructureOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SalaryStructureCountOrderByAggregateInput;
    _max?: Prisma.SalaryStructureMaxOrderByAggregateInput;
    _min?: Prisma.SalaryStructureMinOrderByAggregateInput;
};
export type SalaryStructureScalarWhereWithAggregatesInput = {
    AND?: Prisma.SalaryStructureScalarWhereWithAggregatesInput | Prisma.SalaryStructureScalarWhereWithAggregatesInput[];
    OR?: Prisma.SalaryStructureScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SalaryStructureScalarWhereWithAggregatesInput | Prisma.SalaryStructureScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"SalaryStructure"> | string;
    name?: Prisma.StringWithAggregatesFilter<"SalaryStructure"> | string;
    code?: Prisma.StringWithAggregatesFilter<"SalaryStructure"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"SalaryStructure"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"SalaryStructure"> | boolean;
    effectiveFrom?: Prisma.DateTimeWithAggregatesFilter<"SalaryStructure"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableWithAggregatesFilter<"SalaryStructure"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SalaryStructure"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SalaryStructure"> | Date | string;
};
export type SalaryStructureCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    components?: Prisma.SalaryStructureComponentCreateNestedManyWithoutSalaryStructureInput;
    employeeSalaries?: Prisma.EmployeeSalaryCreateNestedManyWithoutSalaryStructureInput;
};
export type SalaryStructureUncheckedCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    components?: Prisma.SalaryStructureComponentUncheckedCreateNestedManyWithoutSalaryStructureInput;
    employeeSalaries?: Prisma.EmployeeSalaryUncheckedCreateNestedManyWithoutSalaryStructureInput;
};
export type SalaryStructureUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    components?: Prisma.SalaryStructureComponentUpdateManyWithoutSalaryStructureNestedInput;
    employeeSalaries?: Prisma.EmployeeSalaryUpdateManyWithoutSalaryStructureNestedInput;
};
export type SalaryStructureUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    components?: Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutSalaryStructureNestedInput;
    employeeSalaries?: Prisma.EmployeeSalaryUncheckedUpdateManyWithoutSalaryStructureNestedInput;
};
export type SalaryStructureCreateManyInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SalaryStructureUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryStructureUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SalaryStructureCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SalaryStructureMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SalaryStructureMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SalaryStructureScalarRelationFilter = {
    is?: Prisma.SalaryStructureWhereInput;
    isNot?: Prisma.SalaryStructureWhereInput;
};
export type SalaryStructureCreateNestedOneWithoutComponentsInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureCreateWithoutComponentsInput, Prisma.SalaryStructureUncheckedCreateWithoutComponentsInput>;
    connectOrCreate?: Prisma.SalaryStructureCreateOrConnectWithoutComponentsInput;
    connect?: Prisma.SalaryStructureWhereUniqueInput;
};
export type SalaryStructureUpdateOneRequiredWithoutComponentsNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureCreateWithoutComponentsInput, Prisma.SalaryStructureUncheckedCreateWithoutComponentsInput>;
    connectOrCreate?: Prisma.SalaryStructureCreateOrConnectWithoutComponentsInput;
    upsert?: Prisma.SalaryStructureUpsertWithoutComponentsInput;
    connect?: Prisma.SalaryStructureWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SalaryStructureUpdateToOneWithWhereWithoutComponentsInput, Prisma.SalaryStructureUpdateWithoutComponentsInput>, Prisma.SalaryStructureUncheckedUpdateWithoutComponentsInput>;
};
export type SalaryStructureCreateNestedOneWithoutEmployeeSalariesInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureCreateWithoutEmployeeSalariesInput, Prisma.SalaryStructureUncheckedCreateWithoutEmployeeSalariesInput>;
    connectOrCreate?: Prisma.SalaryStructureCreateOrConnectWithoutEmployeeSalariesInput;
    connect?: Prisma.SalaryStructureWhereUniqueInput;
};
export type SalaryStructureUpdateOneRequiredWithoutEmployeeSalariesNestedInput = {
    create?: Prisma.XOR<Prisma.SalaryStructureCreateWithoutEmployeeSalariesInput, Prisma.SalaryStructureUncheckedCreateWithoutEmployeeSalariesInput>;
    connectOrCreate?: Prisma.SalaryStructureCreateOrConnectWithoutEmployeeSalariesInput;
    upsert?: Prisma.SalaryStructureUpsertWithoutEmployeeSalariesInput;
    connect?: Prisma.SalaryStructureWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SalaryStructureUpdateToOneWithWhereWithoutEmployeeSalariesInput, Prisma.SalaryStructureUpdateWithoutEmployeeSalariesInput>, Prisma.SalaryStructureUncheckedUpdateWithoutEmployeeSalariesInput>;
};
export type SalaryStructureCreateWithoutComponentsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employeeSalaries?: Prisma.EmployeeSalaryCreateNestedManyWithoutSalaryStructureInput;
};
export type SalaryStructureUncheckedCreateWithoutComponentsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employeeSalaries?: Prisma.EmployeeSalaryUncheckedCreateNestedManyWithoutSalaryStructureInput;
};
export type SalaryStructureCreateOrConnectWithoutComponentsInput = {
    where: Prisma.SalaryStructureWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryStructureCreateWithoutComponentsInput, Prisma.SalaryStructureUncheckedCreateWithoutComponentsInput>;
};
export type SalaryStructureUpsertWithoutComponentsInput = {
    update: Prisma.XOR<Prisma.SalaryStructureUpdateWithoutComponentsInput, Prisma.SalaryStructureUncheckedUpdateWithoutComponentsInput>;
    create: Prisma.XOR<Prisma.SalaryStructureCreateWithoutComponentsInput, Prisma.SalaryStructureUncheckedCreateWithoutComponentsInput>;
    where?: Prisma.SalaryStructureWhereInput;
};
export type SalaryStructureUpdateToOneWithWhereWithoutComponentsInput = {
    where?: Prisma.SalaryStructureWhereInput;
    data: Prisma.XOR<Prisma.SalaryStructureUpdateWithoutComponentsInput, Prisma.SalaryStructureUncheckedUpdateWithoutComponentsInput>;
};
export type SalaryStructureUpdateWithoutComponentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employeeSalaries?: Prisma.EmployeeSalaryUpdateManyWithoutSalaryStructureNestedInput;
};
export type SalaryStructureUncheckedUpdateWithoutComponentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employeeSalaries?: Prisma.EmployeeSalaryUncheckedUpdateManyWithoutSalaryStructureNestedInput;
};
export type SalaryStructureCreateWithoutEmployeeSalariesInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    components?: Prisma.SalaryStructureComponentCreateNestedManyWithoutSalaryStructureInput;
};
export type SalaryStructureUncheckedCreateWithoutEmployeeSalariesInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    components?: Prisma.SalaryStructureComponentUncheckedCreateNestedManyWithoutSalaryStructureInput;
};
export type SalaryStructureCreateOrConnectWithoutEmployeeSalariesInput = {
    where: Prisma.SalaryStructureWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryStructureCreateWithoutEmployeeSalariesInput, Prisma.SalaryStructureUncheckedCreateWithoutEmployeeSalariesInput>;
};
export type SalaryStructureUpsertWithoutEmployeeSalariesInput = {
    update: Prisma.XOR<Prisma.SalaryStructureUpdateWithoutEmployeeSalariesInput, Prisma.SalaryStructureUncheckedUpdateWithoutEmployeeSalariesInput>;
    create: Prisma.XOR<Prisma.SalaryStructureCreateWithoutEmployeeSalariesInput, Prisma.SalaryStructureUncheckedCreateWithoutEmployeeSalariesInput>;
    where?: Prisma.SalaryStructureWhereInput;
};
export type SalaryStructureUpdateToOneWithWhereWithoutEmployeeSalariesInput = {
    where?: Prisma.SalaryStructureWhereInput;
    data: Prisma.XOR<Prisma.SalaryStructureUpdateWithoutEmployeeSalariesInput, Prisma.SalaryStructureUncheckedUpdateWithoutEmployeeSalariesInput>;
};
export type SalaryStructureUpdateWithoutEmployeeSalariesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    components?: Prisma.SalaryStructureComponentUpdateManyWithoutSalaryStructureNestedInput;
};
export type SalaryStructureUncheckedUpdateWithoutEmployeeSalariesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    components?: Prisma.SalaryStructureComponentUncheckedUpdateManyWithoutSalaryStructureNestedInput;
};
export type SalaryStructureCountOutputType = {
    components: number;
    employeeSalaries: number;
};
export type SalaryStructureCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    components?: boolean | SalaryStructureCountOutputTypeCountComponentsArgs;
    employeeSalaries?: boolean | SalaryStructureCountOutputTypeCountEmployeeSalariesArgs;
};
export type SalaryStructureCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureCountOutputTypeSelect<ExtArgs> | null;
};
export type SalaryStructureCountOutputTypeCountComponentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryStructureComponentWhereInput;
};
export type SalaryStructureCountOutputTypeCountEmployeeSalariesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryWhereInput;
};
export type SalaryStructureSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    components?: boolean | Prisma.SalaryStructure$componentsArgs<ExtArgs>;
    employeeSalaries?: boolean | Prisma.SalaryStructure$employeeSalariesArgs<ExtArgs>;
    _count?: boolean | Prisma.SalaryStructureCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["salaryStructure"]>;
export type SalaryStructureSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["salaryStructure"]>;
export type SalaryStructureSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["salaryStructure"]>;
export type SalaryStructureSelectScalar = {
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SalaryStructureOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "code" | "description" | "isActive" | "effectiveFrom" | "effectiveTo" | "createdAt" | "updatedAt", ExtArgs["result"]["salaryStructure"]>;
export type SalaryStructureInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    components?: boolean | Prisma.SalaryStructure$componentsArgs<ExtArgs>;
    employeeSalaries?: boolean | Prisma.SalaryStructure$employeeSalariesArgs<ExtArgs>;
    _count?: boolean | Prisma.SalaryStructureCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SalaryStructureIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type SalaryStructureIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $SalaryStructurePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SalaryStructure";
    objects: {
        components: Prisma.$SalaryStructureComponentPayload<ExtArgs>[];
        employeeSalaries: Prisma.$EmployeeSalaryPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        code: string;
        description: string | null;
        isActive: boolean;
        effectiveFrom: Date;
        effectiveTo: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["salaryStructure"]>;
    composites: {};
};
export type SalaryStructureGetPayload<S extends boolean | null | undefined | SalaryStructureDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload, S>;
export type SalaryStructureCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SalaryStructureFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SalaryStructureCountAggregateInputType | true;
};
export interface SalaryStructureDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SalaryStructure'];
        meta: {
            name: 'SalaryStructure';
        };
    };
    findUnique<T extends SalaryStructureFindUniqueArgs>(args: Prisma.SelectSubset<T, SalaryStructureFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SalaryStructureFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SalaryStructureFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SalaryStructureFindFirstArgs>(args?: Prisma.SelectSubset<T, SalaryStructureFindFirstArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SalaryStructureFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SalaryStructureFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SalaryStructureFindManyArgs>(args?: Prisma.SelectSubset<T, SalaryStructureFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SalaryStructureCreateArgs>(args: Prisma.SelectSubset<T, SalaryStructureCreateArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SalaryStructureCreateManyArgs>(args?: Prisma.SelectSubset<T, SalaryStructureCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SalaryStructureCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SalaryStructureCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SalaryStructureDeleteArgs>(args: Prisma.SelectSubset<T, SalaryStructureDeleteArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SalaryStructureUpdateArgs>(args: Prisma.SelectSubset<T, SalaryStructureUpdateArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SalaryStructureDeleteManyArgs>(args?: Prisma.SelectSubset<T, SalaryStructureDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SalaryStructureUpdateManyArgs>(args: Prisma.SelectSubset<T, SalaryStructureUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SalaryStructureUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SalaryStructureUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SalaryStructureUpsertArgs>(args: Prisma.SelectSubset<T, SalaryStructureUpsertArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SalaryStructureCountArgs>(args?: Prisma.Subset<T, SalaryStructureCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SalaryStructureCountAggregateOutputType> : number>;
    aggregate<T extends SalaryStructureAggregateArgs>(args: Prisma.Subset<T, SalaryStructureAggregateArgs>): Prisma.PrismaPromise<GetSalaryStructureAggregateType<T>>;
    groupBy<T extends SalaryStructureGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SalaryStructureGroupByArgs['orderBy'];
    } : {
        orderBy?: SalaryStructureGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SalaryStructureGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSalaryStructureGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SalaryStructureFieldRefs;
}
export interface Prisma__SalaryStructureClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    components<T extends Prisma.SalaryStructure$componentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryStructure$componentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SalaryStructureComponentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    employeeSalaries<T extends Prisma.SalaryStructure$employeeSalariesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryStructure$employeeSalariesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SalaryStructureFieldRefs {
    readonly id: Prisma.FieldRef<"SalaryStructure", 'String'>;
    readonly name: Prisma.FieldRef<"SalaryStructure", 'String'>;
    readonly code: Prisma.FieldRef<"SalaryStructure", 'String'>;
    readonly description: Prisma.FieldRef<"SalaryStructure", 'String'>;
    readonly isActive: Prisma.FieldRef<"SalaryStructure", 'Boolean'>;
    readonly effectiveFrom: Prisma.FieldRef<"SalaryStructure", 'DateTime'>;
    readonly effectiveTo: Prisma.FieldRef<"SalaryStructure", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"SalaryStructure", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SalaryStructure", 'DateTime'>;
}
export type SalaryStructureFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    where: Prisma.SalaryStructureWhereUniqueInput;
};
export type SalaryStructureFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    where: Prisma.SalaryStructureWhereUniqueInput;
};
export type SalaryStructureFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    where?: Prisma.SalaryStructureWhereInput;
    orderBy?: Prisma.SalaryStructureOrderByWithRelationInput | Prisma.SalaryStructureOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryStructureScalarFieldEnum | Prisma.SalaryStructureScalarFieldEnum[];
};
export type SalaryStructureFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    where?: Prisma.SalaryStructureWhereInput;
    orderBy?: Prisma.SalaryStructureOrderByWithRelationInput | Prisma.SalaryStructureOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryStructureScalarFieldEnum | Prisma.SalaryStructureScalarFieldEnum[];
};
export type SalaryStructureFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    where?: Prisma.SalaryStructureWhereInput;
    orderBy?: Prisma.SalaryStructureOrderByWithRelationInput | Prisma.SalaryStructureOrderByWithRelationInput[];
    cursor?: Prisma.SalaryStructureWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SalaryStructureScalarFieldEnum | Prisma.SalaryStructureScalarFieldEnum[];
};
export type SalaryStructureCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryStructureCreateInput, Prisma.SalaryStructureUncheckedCreateInput>;
};
export type SalaryStructureCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SalaryStructureCreateManyInput | Prisma.SalaryStructureCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SalaryStructureCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    data: Prisma.SalaryStructureCreateManyInput | Prisma.SalaryStructureCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SalaryStructureUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryStructureUpdateInput, Prisma.SalaryStructureUncheckedUpdateInput>;
    where: Prisma.SalaryStructureWhereUniqueInput;
};
export type SalaryStructureUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SalaryStructureUpdateManyMutationInput, Prisma.SalaryStructureUncheckedUpdateManyInput>;
    where?: Prisma.SalaryStructureWhereInput;
    limit?: number;
};
export type SalaryStructureUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SalaryStructureUpdateManyMutationInput, Prisma.SalaryStructureUncheckedUpdateManyInput>;
    where?: Prisma.SalaryStructureWhereInput;
    limit?: number;
};
export type SalaryStructureUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    where: Prisma.SalaryStructureWhereUniqueInput;
    create: Prisma.XOR<Prisma.SalaryStructureCreateInput, Prisma.SalaryStructureUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SalaryStructureUpdateInput, Prisma.SalaryStructureUncheckedUpdateInput>;
};
export type SalaryStructureDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
    where: Prisma.SalaryStructureWhereUniqueInput;
};
export type SalaryStructureDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SalaryStructureWhereInput;
    limit?: number;
};
export type SalaryStructure$componentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SalaryStructure$employeeSalariesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryInclude<ExtArgs> | null;
    where?: Prisma.EmployeeSalaryWhereInput;
    orderBy?: Prisma.EmployeeSalaryOrderByWithRelationInput | Prisma.EmployeeSalaryOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeSalaryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeSalaryScalarFieldEnum | Prisma.EmployeeSalaryScalarFieldEnum[];
};
export type SalaryStructureDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SalaryStructureSelect<ExtArgs> | null;
    omit?: Prisma.SalaryStructureOmit<ExtArgs> | null;
    include?: Prisma.SalaryStructureInclude<ExtArgs> | null;
};
