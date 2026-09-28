import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EmployeeSalaryModel = runtime.Types.Result.DefaultSelection<Prisma.$EmployeeSalaryPayload>;
export type AggregateEmployeeSalary = {
    _count: EmployeeSalaryCountAggregateOutputType | null;
    _avg: EmployeeSalaryAvgAggregateOutputType | null;
    _sum: EmployeeSalarySumAggregateOutputType | null;
    _min: EmployeeSalaryMinAggregateOutputType | null;
    _max: EmployeeSalaryMaxAggregateOutputType | null;
};
export type EmployeeSalaryAvgAggregateOutputType = {
    monthlyGross: runtime.Decimal | null;
    annualGross: runtime.Decimal | null;
    monthlyCtc: runtime.Decimal | null;
    annualCtc: runtime.Decimal | null;
};
export type EmployeeSalarySumAggregateOutputType = {
    monthlyGross: runtime.Decimal | null;
    annualGross: runtime.Decimal | null;
    monthlyCtc: runtime.Decimal | null;
    annualCtc: runtime.Decimal | null;
};
export type EmployeeSalaryMinAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    salaryStructureId: string | null;
    monthlyGross: runtime.Decimal | null;
    annualGross: runtime.Decimal | null;
    monthlyCtc: runtime.Decimal | null;
    annualCtc: runtime.Decimal | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    reason: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type EmployeeSalaryMaxAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    salaryStructureId: string | null;
    monthlyGross: runtime.Decimal | null;
    annualGross: runtime.Decimal | null;
    monthlyCtc: runtime.Decimal | null;
    annualCtc: runtime.Decimal | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    reason: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type EmployeeSalaryCountAggregateOutputType = {
    id: number;
    employeeId: number;
    salaryStructureId: number;
    monthlyGross: number;
    annualGross: number;
    monthlyCtc: number;
    annualCtc: number;
    effectiveFrom: number;
    effectiveTo: number;
    reason: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type EmployeeSalaryAvgAggregateInputType = {
    monthlyGross?: true;
    annualGross?: true;
    monthlyCtc?: true;
    annualCtc?: true;
};
export type EmployeeSalarySumAggregateInputType = {
    monthlyGross?: true;
    annualGross?: true;
    monthlyCtc?: true;
    annualCtc?: true;
};
export type EmployeeSalaryMinAggregateInputType = {
    id?: true;
    employeeId?: true;
    salaryStructureId?: true;
    monthlyGross?: true;
    annualGross?: true;
    monthlyCtc?: true;
    annualCtc?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    reason?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type EmployeeSalaryMaxAggregateInputType = {
    id?: true;
    employeeId?: true;
    salaryStructureId?: true;
    monthlyGross?: true;
    annualGross?: true;
    monthlyCtc?: true;
    annualCtc?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    reason?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type EmployeeSalaryCountAggregateInputType = {
    id?: true;
    employeeId?: true;
    salaryStructureId?: true;
    monthlyGross?: true;
    annualGross?: true;
    monthlyCtc?: true;
    annualCtc?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    reason?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type EmployeeSalaryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryWhereInput;
    orderBy?: Prisma.EmployeeSalaryOrderByWithRelationInput | Prisma.EmployeeSalaryOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeSalaryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EmployeeSalaryCountAggregateInputType;
    _avg?: EmployeeSalaryAvgAggregateInputType;
    _sum?: EmployeeSalarySumAggregateInputType;
    _min?: EmployeeSalaryMinAggregateInputType;
    _max?: EmployeeSalaryMaxAggregateInputType;
};
export type GetEmployeeSalaryAggregateType<T extends EmployeeSalaryAggregateArgs> = {
    [P in keyof T & keyof AggregateEmployeeSalary]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEmployeeSalary[P]> : Prisma.GetScalarType<T[P], AggregateEmployeeSalary[P]>;
};
export type EmployeeSalaryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryWhereInput;
    orderBy?: Prisma.EmployeeSalaryOrderByWithAggregationInput | Prisma.EmployeeSalaryOrderByWithAggregationInput[];
    by: Prisma.EmployeeSalaryScalarFieldEnum[] | Prisma.EmployeeSalaryScalarFieldEnum;
    having?: Prisma.EmployeeSalaryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EmployeeSalaryCountAggregateInputType | true;
    _avg?: EmployeeSalaryAvgAggregateInputType;
    _sum?: EmployeeSalarySumAggregateInputType;
    _min?: EmployeeSalaryMinAggregateInputType;
    _max?: EmployeeSalaryMaxAggregateInputType;
};
export type EmployeeSalaryGroupByOutputType = {
    id: string;
    employeeId: string;
    salaryStructureId: string;
    monthlyGross: runtime.Decimal | null;
    annualGross: runtime.Decimal | null;
    monthlyCtc: runtime.Decimal | null;
    annualCtc: runtime.Decimal | null;
    effectiveFrom: Date;
    effectiveTo: Date | null;
    reason: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: EmployeeSalaryCountAggregateOutputType | null;
    _avg: EmployeeSalaryAvgAggregateOutputType | null;
    _sum: EmployeeSalarySumAggregateOutputType | null;
    _min: EmployeeSalaryMinAggregateOutputType | null;
    _max: EmployeeSalaryMaxAggregateOutputType | null;
};
export type GetEmployeeSalaryGroupByPayload<T extends EmployeeSalaryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EmployeeSalaryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EmployeeSalaryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EmployeeSalaryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EmployeeSalaryGroupByOutputType[P]>;
}>>;
export type EmployeeSalaryWhereInput = {
    AND?: Prisma.EmployeeSalaryWhereInput | Prisma.EmployeeSalaryWhereInput[];
    OR?: Prisma.EmployeeSalaryWhereInput[];
    NOT?: Prisma.EmployeeSalaryWhereInput | Prisma.EmployeeSalaryWhereInput[];
    id?: Prisma.UuidFilter<"EmployeeSalary"> | string;
    employeeId?: Prisma.UuidFilter<"EmployeeSalary"> | string;
    salaryStructureId?: Prisma.UuidFilter<"EmployeeSalary"> | string;
    monthlyGross?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"EmployeeSalary"> | Date | string | null;
    reason?: Prisma.StringNullableFilter<"EmployeeSalary"> | string | null;
    isActive?: Prisma.BoolFilter<"EmployeeSalary"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    salaryStructure?: Prisma.XOR<Prisma.SalaryStructureScalarRelationFilter, Prisma.SalaryStructureWhereInput>;
    components?: Prisma.EmployeeSalaryComponentListRelationFilter;
};
export type EmployeeSalaryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    monthlyGross?: Prisma.SortOrderInput | Prisma.SortOrder;
    annualGross?: Prisma.SortOrderInput | Prisma.SortOrder;
    monthlyCtc?: Prisma.SortOrderInput | Prisma.SortOrder;
    annualCtc?: Prisma.SortOrderInput | Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
    salaryStructure?: Prisma.SalaryStructureOrderByWithRelationInput;
    components?: Prisma.EmployeeSalaryComponentOrderByRelationAggregateInput;
};
export type EmployeeSalaryWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.EmployeeSalaryWhereInput | Prisma.EmployeeSalaryWhereInput[];
    OR?: Prisma.EmployeeSalaryWhereInput[];
    NOT?: Prisma.EmployeeSalaryWhereInput | Prisma.EmployeeSalaryWhereInput[];
    employeeId?: Prisma.UuidFilter<"EmployeeSalary"> | string;
    salaryStructureId?: Prisma.UuidFilter<"EmployeeSalary"> | string;
    monthlyGross?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"EmployeeSalary"> | Date | string | null;
    reason?: Prisma.StringNullableFilter<"EmployeeSalary"> | string | null;
    isActive?: Prisma.BoolFilter<"EmployeeSalary"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    salaryStructure?: Prisma.XOR<Prisma.SalaryStructureScalarRelationFilter, Prisma.SalaryStructureWhereInput>;
    components?: Prisma.EmployeeSalaryComponentListRelationFilter;
}, "id">;
export type EmployeeSalaryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    monthlyGross?: Prisma.SortOrderInput | Prisma.SortOrder;
    annualGross?: Prisma.SortOrderInput | Prisma.SortOrder;
    monthlyCtc?: Prisma.SortOrderInput | Prisma.SortOrder;
    annualCtc?: Prisma.SortOrderInput | Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.EmployeeSalaryCountOrderByAggregateInput;
    _avg?: Prisma.EmployeeSalaryAvgOrderByAggregateInput;
    _max?: Prisma.EmployeeSalaryMaxOrderByAggregateInput;
    _min?: Prisma.EmployeeSalaryMinOrderByAggregateInput;
    _sum?: Prisma.EmployeeSalarySumOrderByAggregateInput;
};
export type EmployeeSalaryScalarWhereWithAggregatesInput = {
    AND?: Prisma.EmployeeSalaryScalarWhereWithAggregatesInput | Prisma.EmployeeSalaryScalarWhereWithAggregatesInput[];
    OR?: Prisma.EmployeeSalaryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EmployeeSalaryScalarWhereWithAggregatesInput | Prisma.EmployeeSalaryScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"EmployeeSalary"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"EmployeeSalary"> | string;
    salaryStructureId?: Prisma.UuidWithAggregatesFilter<"EmployeeSalary"> | string;
    monthlyGross?: Prisma.DecimalNullableWithAggregatesFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.DecimalNullableWithAggregatesFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.DecimalNullableWithAggregatesFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.DecimalNullableWithAggregatesFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeWithAggregatesFilter<"EmployeeSalary"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableWithAggregatesFilter<"EmployeeSalary"> | Date | string | null;
    reason?: Prisma.StringNullableWithAggregatesFilter<"EmployeeSalary"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"EmployeeSalary"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeSalary"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeSalary"> | Date | string;
};
export type EmployeeSalaryCreateInput = {
    id?: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutSalariesInput;
    salaryStructure: Prisma.SalaryStructureCreateNestedOneWithoutEmployeeSalariesInput;
    components?: Prisma.EmployeeSalaryComponentCreateNestedManyWithoutEmployeeSalaryInput;
};
export type EmployeeSalaryUncheckedCreateInput = {
    id?: string;
    employeeId: string;
    salaryStructureId: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    components?: Prisma.EmployeeSalaryComponentUncheckedCreateNestedManyWithoutEmployeeSalaryInput;
};
export type EmployeeSalaryUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutSalariesNestedInput;
    salaryStructure?: Prisma.SalaryStructureUpdateOneRequiredWithoutEmployeeSalariesNestedInput;
    components?: Prisma.EmployeeSalaryComponentUpdateManyWithoutEmployeeSalaryNestedInput;
};
export type EmployeeSalaryUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    components?: Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutEmployeeSalaryNestedInput;
};
export type EmployeeSalaryCreateManyInput = {
    id?: string;
    employeeId: string;
    salaryStructureId: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeSalaryUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeSalaryUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeSalaryListRelationFilter = {
    every?: Prisma.EmployeeSalaryWhereInput;
    some?: Prisma.EmployeeSalaryWhereInput;
    none?: Prisma.EmployeeSalaryWhereInput;
};
export type EmployeeSalaryOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EmployeeSalaryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    monthlyGross?: Prisma.SortOrder;
    annualGross?: Prisma.SortOrder;
    monthlyCtc?: Prisma.SortOrder;
    annualCtc?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeSalaryAvgOrderByAggregateInput = {
    monthlyGross?: Prisma.SortOrder;
    annualGross?: Prisma.SortOrder;
    monthlyCtc?: Prisma.SortOrder;
    annualCtc?: Prisma.SortOrder;
};
export type EmployeeSalaryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    monthlyGross?: Prisma.SortOrder;
    annualGross?: Prisma.SortOrder;
    monthlyCtc?: Prisma.SortOrder;
    annualCtc?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeSalaryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    salaryStructureId?: Prisma.SortOrder;
    monthlyGross?: Prisma.SortOrder;
    annualGross?: Prisma.SortOrder;
    monthlyCtc?: Prisma.SortOrder;
    annualCtc?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeSalarySumOrderByAggregateInput = {
    monthlyGross?: Prisma.SortOrder;
    annualGross?: Prisma.SortOrder;
    monthlyCtc?: Prisma.SortOrder;
    annualCtc?: Prisma.SortOrder;
};
export type EmployeeSalaryScalarRelationFilter = {
    is?: Prisma.EmployeeSalaryWhereInput;
    isNot?: Prisma.EmployeeSalaryWhereInput;
};
export type EmployeeSalaryCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutEmployeeInput, Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeSalaryCreateWithoutEmployeeInput[] | Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeSalaryCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeSalaryCreateManyEmployeeInputEnvelope;
    connect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
};
export type EmployeeSalaryUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutEmployeeInput, Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeSalaryCreateWithoutEmployeeInput[] | Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeSalaryCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeSalaryCreateManyEmployeeInputEnvelope;
    connect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
};
export type EmployeeSalaryUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutEmployeeInput, Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeSalaryCreateWithoutEmployeeInput[] | Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeSalaryCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.EmployeeSalaryUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeSalaryUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeSalaryCreateManyEmployeeInputEnvelope;
    set?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeSalaryUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.EmployeeSalaryUpdateManyWithWhereWithoutEmployeeInput | Prisma.EmployeeSalaryUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.EmployeeSalaryScalarWhereInput | Prisma.EmployeeSalaryScalarWhereInput[];
};
export type EmployeeSalaryUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutEmployeeInput, Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeSalaryCreateWithoutEmployeeInput[] | Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeSalaryCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.EmployeeSalaryUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeSalaryUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeSalaryCreateManyEmployeeInputEnvelope;
    set?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeSalaryUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.EmployeeSalaryUpdateManyWithWhereWithoutEmployeeInput | Prisma.EmployeeSalaryUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.EmployeeSalaryScalarWhereInput | Prisma.EmployeeSalaryScalarWhereInput[];
};
export type EmployeeSalaryCreateNestedManyWithoutSalaryStructureInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput, Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput> | Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput[] | Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput[];
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput | Prisma.EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput[];
    createMany?: Prisma.EmployeeSalaryCreateManySalaryStructureInputEnvelope;
    connect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
};
export type EmployeeSalaryUncheckedCreateNestedManyWithoutSalaryStructureInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput, Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput> | Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput[] | Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput[];
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput | Prisma.EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput[];
    createMany?: Prisma.EmployeeSalaryCreateManySalaryStructureInputEnvelope;
    connect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
};
export type EmployeeSalaryUpdateManyWithoutSalaryStructureNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput, Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput> | Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput[] | Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput[];
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput | Prisma.EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput[];
    upsert?: Prisma.EmployeeSalaryUpsertWithWhereUniqueWithoutSalaryStructureInput | Prisma.EmployeeSalaryUpsertWithWhereUniqueWithoutSalaryStructureInput[];
    createMany?: Prisma.EmployeeSalaryCreateManySalaryStructureInputEnvelope;
    set?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryUpdateWithWhereUniqueWithoutSalaryStructureInput | Prisma.EmployeeSalaryUpdateWithWhereUniqueWithoutSalaryStructureInput[];
    updateMany?: Prisma.EmployeeSalaryUpdateManyWithWhereWithoutSalaryStructureInput | Prisma.EmployeeSalaryUpdateManyWithWhereWithoutSalaryStructureInput[];
    deleteMany?: Prisma.EmployeeSalaryScalarWhereInput | Prisma.EmployeeSalaryScalarWhereInput[];
};
export type EmployeeSalaryUncheckedUpdateManyWithoutSalaryStructureNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput, Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput> | Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput[] | Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput[];
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput | Prisma.EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput[];
    upsert?: Prisma.EmployeeSalaryUpsertWithWhereUniqueWithoutSalaryStructureInput | Prisma.EmployeeSalaryUpsertWithWhereUniqueWithoutSalaryStructureInput[];
    createMany?: Prisma.EmployeeSalaryCreateManySalaryStructureInputEnvelope;
    set?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    disconnect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    delete?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    connect?: Prisma.EmployeeSalaryWhereUniqueInput | Prisma.EmployeeSalaryWhereUniqueInput[];
    update?: Prisma.EmployeeSalaryUpdateWithWhereUniqueWithoutSalaryStructureInput | Prisma.EmployeeSalaryUpdateWithWhereUniqueWithoutSalaryStructureInput[];
    updateMany?: Prisma.EmployeeSalaryUpdateManyWithWhereWithoutSalaryStructureInput | Prisma.EmployeeSalaryUpdateManyWithWhereWithoutSalaryStructureInput[];
    deleteMany?: Prisma.EmployeeSalaryScalarWhereInput | Prisma.EmployeeSalaryScalarWhereInput[];
};
export type EmployeeSalaryCreateNestedOneWithoutComponentsInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutComponentsInput, Prisma.EmployeeSalaryUncheckedCreateWithoutComponentsInput>;
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutComponentsInput;
    connect?: Prisma.EmployeeSalaryWhereUniqueInput;
};
export type EmployeeSalaryUpdateOneRequiredWithoutComponentsNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutComponentsInput, Prisma.EmployeeSalaryUncheckedCreateWithoutComponentsInput>;
    connectOrCreate?: Prisma.EmployeeSalaryCreateOrConnectWithoutComponentsInput;
    upsert?: Prisma.EmployeeSalaryUpsertWithoutComponentsInput;
    connect?: Prisma.EmployeeSalaryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EmployeeSalaryUpdateToOneWithWhereWithoutComponentsInput, Prisma.EmployeeSalaryUpdateWithoutComponentsInput>, Prisma.EmployeeSalaryUncheckedUpdateWithoutComponentsInput>;
};
export type EmployeeSalaryCreateWithoutEmployeeInput = {
    id?: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    salaryStructure: Prisma.SalaryStructureCreateNestedOneWithoutEmployeeSalariesInput;
    components?: Prisma.EmployeeSalaryComponentCreateNestedManyWithoutEmployeeSalaryInput;
};
export type EmployeeSalaryUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    salaryStructureId: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    components?: Prisma.EmployeeSalaryComponentUncheckedCreateNestedManyWithoutEmployeeSalaryInput;
};
export type EmployeeSalaryCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.EmployeeSalaryWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutEmployeeInput, Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput>;
};
export type EmployeeSalaryCreateManyEmployeeInputEnvelope = {
    data: Prisma.EmployeeSalaryCreateManyEmployeeInput | Prisma.EmployeeSalaryCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type EmployeeSalaryUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.EmployeeSalaryWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeSalaryUpdateWithoutEmployeeInput, Prisma.EmployeeSalaryUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutEmployeeInput, Prisma.EmployeeSalaryUncheckedCreateWithoutEmployeeInput>;
};
export type EmployeeSalaryUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.EmployeeSalaryWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryUpdateWithoutEmployeeInput, Prisma.EmployeeSalaryUncheckedUpdateWithoutEmployeeInput>;
};
export type EmployeeSalaryUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.EmployeeSalaryScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryUpdateManyMutationInput, Prisma.EmployeeSalaryUncheckedUpdateManyWithoutEmployeeInput>;
};
export type EmployeeSalaryScalarWhereInput = {
    AND?: Prisma.EmployeeSalaryScalarWhereInput | Prisma.EmployeeSalaryScalarWhereInput[];
    OR?: Prisma.EmployeeSalaryScalarWhereInput[];
    NOT?: Prisma.EmployeeSalaryScalarWhereInput | Prisma.EmployeeSalaryScalarWhereInput[];
    id?: Prisma.UuidFilter<"EmployeeSalary"> | string;
    employeeId?: Prisma.UuidFilter<"EmployeeSalary"> | string;
    salaryStructureId?: Prisma.UuidFilter<"EmployeeSalary"> | string;
    monthlyGross?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.DecimalNullableFilter<"EmployeeSalary"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"EmployeeSalary"> | Date | string | null;
    reason?: Prisma.StringNullableFilter<"EmployeeSalary"> | string | null;
    isActive?: Prisma.BoolFilter<"EmployeeSalary"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeSalary"> | Date | string;
};
export type EmployeeSalaryCreateWithoutSalaryStructureInput = {
    id?: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutSalariesInput;
    components?: Prisma.EmployeeSalaryComponentCreateNestedManyWithoutEmployeeSalaryInput;
};
export type EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput = {
    id?: string;
    employeeId: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    components?: Prisma.EmployeeSalaryComponentUncheckedCreateNestedManyWithoutEmployeeSalaryInput;
};
export type EmployeeSalaryCreateOrConnectWithoutSalaryStructureInput = {
    where: Prisma.EmployeeSalaryWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput, Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput>;
};
export type EmployeeSalaryCreateManySalaryStructureInputEnvelope = {
    data: Prisma.EmployeeSalaryCreateManySalaryStructureInput | Prisma.EmployeeSalaryCreateManySalaryStructureInput[];
    skipDuplicates?: boolean;
};
export type EmployeeSalaryUpsertWithWhereUniqueWithoutSalaryStructureInput = {
    where: Prisma.EmployeeSalaryWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeSalaryUpdateWithoutSalaryStructureInput, Prisma.EmployeeSalaryUncheckedUpdateWithoutSalaryStructureInput>;
    create: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutSalaryStructureInput, Prisma.EmployeeSalaryUncheckedCreateWithoutSalaryStructureInput>;
};
export type EmployeeSalaryUpdateWithWhereUniqueWithoutSalaryStructureInput = {
    where: Prisma.EmployeeSalaryWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryUpdateWithoutSalaryStructureInput, Prisma.EmployeeSalaryUncheckedUpdateWithoutSalaryStructureInput>;
};
export type EmployeeSalaryUpdateManyWithWhereWithoutSalaryStructureInput = {
    where: Prisma.EmployeeSalaryScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryUpdateManyMutationInput, Prisma.EmployeeSalaryUncheckedUpdateManyWithoutSalaryStructureInput>;
};
export type EmployeeSalaryCreateWithoutComponentsInput = {
    id?: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutSalariesInput;
    salaryStructure: Prisma.SalaryStructureCreateNestedOneWithoutEmployeeSalariesInput;
};
export type EmployeeSalaryUncheckedCreateWithoutComponentsInput = {
    id?: string;
    employeeId: string;
    salaryStructureId: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeSalaryCreateOrConnectWithoutComponentsInput = {
    where: Prisma.EmployeeSalaryWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutComponentsInput, Prisma.EmployeeSalaryUncheckedCreateWithoutComponentsInput>;
};
export type EmployeeSalaryUpsertWithoutComponentsInput = {
    update: Prisma.XOR<Prisma.EmployeeSalaryUpdateWithoutComponentsInput, Prisma.EmployeeSalaryUncheckedUpdateWithoutComponentsInput>;
    create: Prisma.XOR<Prisma.EmployeeSalaryCreateWithoutComponentsInput, Prisma.EmployeeSalaryUncheckedCreateWithoutComponentsInput>;
    where?: Prisma.EmployeeSalaryWhereInput;
};
export type EmployeeSalaryUpdateToOneWithWhereWithoutComponentsInput = {
    where?: Prisma.EmployeeSalaryWhereInput;
    data: Prisma.XOR<Prisma.EmployeeSalaryUpdateWithoutComponentsInput, Prisma.EmployeeSalaryUncheckedUpdateWithoutComponentsInput>;
};
export type EmployeeSalaryUpdateWithoutComponentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutSalariesNestedInput;
    salaryStructure?: Prisma.SalaryStructureUpdateOneRequiredWithoutEmployeeSalariesNestedInput;
};
export type EmployeeSalaryUncheckedUpdateWithoutComponentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeSalaryCreateManyEmployeeInput = {
    id?: string;
    salaryStructureId: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeSalaryUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    salaryStructure?: Prisma.SalaryStructureUpdateOneRequiredWithoutEmployeeSalariesNestedInput;
    components?: Prisma.EmployeeSalaryComponentUpdateManyWithoutEmployeeSalaryNestedInput;
};
export type EmployeeSalaryUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    components?: Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutEmployeeSalaryNestedInput;
};
export type EmployeeSalaryUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    salaryStructureId?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeSalaryCreateManySalaryStructureInput = {
    id?: string;
    employeeId: string;
    monthlyGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    reason?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeSalaryUpdateWithoutSalaryStructureInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutSalariesNestedInput;
    components?: Prisma.EmployeeSalaryComponentUpdateManyWithoutEmployeeSalaryNestedInput;
};
export type EmployeeSalaryUncheckedUpdateWithoutSalaryStructureInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    components?: Prisma.EmployeeSalaryComponentUncheckedUpdateManyWithoutEmployeeSalaryNestedInput;
};
export type EmployeeSalaryUncheckedUpdateManyWithoutSalaryStructureInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    monthlyGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualGross?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    monthlyCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    annualCtc?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeSalaryCountOutputType = {
    components: number;
};
export type EmployeeSalaryCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    components?: boolean | EmployeeSalaryCountOutputTypeCountComponentsArgs;
};
export type EmployeeSalaryCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalaryCountOutputTypeSelect<ExtArgs> | null;
};
export type EmployeeSalaryCountOutputTypeCountComponentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryComponentWhereInput;
};
export type EmployeeSalarySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    salaryStructureId?: boolean;
    monthlyGross?: boolean;
    annualGross?: boolean;
    monthlyCtc?: boolean;
    annualCtc?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    reason?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
    components?: boolean | Prisma.EmployeeSalary$componentsArgs<ExtArgs>;
    _count?: boolean | Prisma.EmployeeSalaryCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["employeeSalary"]>;
export type EmployeeSalarySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    salaryStructureId?: boolean;
    monthlyGross?: boolean;
    annualGross?: boolean;
    monthlyCtc?: boolean;
    annualCtc?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    reason?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["employeeSalary"]>;
export type EmployeeSalarySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    salaryStructureId?: boolean;
    monthlyGross?: boolean;
    annualGross?: boolean;
    monthlyCtc?: boolean;
    annualCtc?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    reason?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["employeeSalary"]>;
export type EmployeeSalarySelectScalar = {
    id?: boolean;
    employeeId?: boolean;
    salaryStructureId?: boolean;
    monthlyGross?: boolean;
    annualGross?: boolean;
    monthlyCtc?: boolean;
    annualCtc?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    reason?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type EmployeeSalaryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeId" | "salaryStructureId" | "monthlyGross" | "annualGross" | "monthlyCtc" | "annualCtc" | "effectiveFrom" | "effectiveTo" | "reason" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["employeeSalary"]>;
export type EmployeeSalaryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
    components?: boolean | Prisma.EmployeeSalary$componentsArgs<ExtArgs>;
    _count?: boolean | Prisma.EmployeeSalaryCountOutputTypeDefaultArgs<ExtArgs>;
};
export type EmployeeSalaryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
};
export type EmployeeSalaryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    salaryStructure?: boolean | Prisma.SalaryStructureDefaultArgs<ExtArgs>;
};
export type $EmployeeSalaryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EmployeeSalary";
    objects: {
        employee: Prisma.$EmployeePayload<ExtArgs>;
        salaryStructure: Prisma.$SalaryStructurePayload<ExtArgs>;
        components: Prisma.$EmployeeSalaryComponentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeId: string;
        salaryStructureId: string;
        monthlyGross: runtime.Decimal | null;
        annualGross: runtime.Decimal | null;
        monthlyCtc: runtime.Decimal | null;
        annualCtc: runtime.Decimal | null;
        effectiveFrom: Date;
        effectiveTo: Date | null;
        reason: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["employeeSalary"]>;
    composites: {};
};
export type EmployeeSalaryGetPayload<S extends boolean | null | undefined | EmployeeSalaryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload, S>;
export type EmployeeSalaryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EmployeeSalaryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EmployeeSalaryCountAggregateInputType | true;
};
export interface EmployeeSalaryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EmployeeSalary'];
        meta: {
            name: 'EmployeeSalary';
        };
    };
    findUnique<T extends EmployeeSalaryFindUniqueArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EmployeeSalaryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EmployeeSalaryFindFirstArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryFindFirstArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EmployeeSalaryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EmployeeSalaryFindManyArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EmployeeSalaryCreateArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryCreateArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EmployeeSalaryCreateManyArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EmployeeSalaryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EmployeeSalaryDeleteArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryDeleteArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EmployeeSalaryUpdateArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryUpdateArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EmployeeSalaryDeleteManyArgs>(args?: Prisma.SelectSubset<T, EmployeeSalaryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EmployeeSalaryUpdateManyArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EmployeeSalaryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EmployeeSalaryUpsertArgs>(args: Prisma.SelectSubset<T, EmployeeSalaryUpsertArgs<ExtArgs>>): Prisma.Prisma__EmployeeSalaryClient<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EmployeeSalaryCountArgs>(args?: Prisma.Subset<T, EmployeeSalaryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EmployeeSalaryCountAggregateOutputType> : number>;
    aggregate<T extends EmployeeSalaryAggregateArgs>(args: Prisma.Subset<T, EmployeeSalaryAggregateArgs>): Prisma.PrismaPromise<GetEmployeeSalaryAggregateType<T>>;
    groupBy<T extends EmployeeSalaryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EmployeeSalaryGroupByArgs['orderBy'];
    } : {
        orderBy?: EmployeeSalaryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EmployeeSalaryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmployeeSalaryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EmployeeSalaryFieldRefs;
}
export interface Prisma__EmployeeSalaryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    salaryStructure<T extends Prisma.SalaryStructureDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryStructureDefaultArgs<ExtArgs>>): Prisma.Prisma__SalaryStructureClient<runtime.Types.Result.GetResult<Prisma.$SalaryStructurePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    components<T extends Prisma.EmployeeSalary$componentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeSalary$componentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeSalaryComponentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EmployeeSalaryFieldRefs {
    readonly id: Prisma.FieldRef<"EmployeeSalary", 'String'>;
    readonly employeeId: Prisma.FieldRef<"EmployeeSalary", 'String'>;
    readonly salaryStructureId: Prisma.FieldRef<"EmployeeSalary", 'String'>;
    readonly monthlyGross: Prisma.FieldRef<"EmployeeSalary", 'Decimal'>;
    readonly annualGross: Prisma.FieldRef<"EmployeeSalary", 'Decimal'>;
    readonly monthlyCtc: Prisma.FieldRef<"EmployeeSalary", 'Decimal'>;
    readonly annualCtc: Prisma.FieldRef<"EmployeeSalary", 'Decimal'>;
    readonly effectiveFrom: Prisma.FieldRef<"EmployeeSalary", 'DateTime'>;
    readonly effectiveTo: Prisma.FieldRef<"EmployeeSalary", 'DateTime'>;
    readonly reason: Prisma.FieldRef<"EmployeeSalary", 'String'>;
    readonly isActive: Prisma.FieldRef<"EmployeeSalary", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"EmployeeSalary", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"EmployeeSalary", 'DateTime'>;
}
export type EmployeeSalaryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryInclude<ExtArgs> | null;
    where: Prisma.EmployeeSalaryWhereUniqueInput;
};
export type EmployeeSalaryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryInclude<ExtArgs> | null;
    where: Prisma.EmployeeSalaryWhereUniqueInput;
};
export type EmployeeSalaryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type EmployeeSalaryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type EmployeeSalaryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type EmployeeSalaryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeSalaryCreateInput, Prisma.EmployeeSalaryUncheckedCreateInput>;
};
export type EmployeeSalaryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EmployeeSalaryCreateManyInput | Prisma.EmployeeSalaryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EmployeeSalaryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    data: Prisma.EmployeeSalaryCreateManyInput | Prisma.EmployeeSalaryCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.EmployeeSalaryIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type EmployeeSalaryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeSalaryUpdateInput, Prisma.EmployeeSalaryUncheckedUpdateInput>;
    where: Prisma.EmployeeSalaryWhereUniqueInput;
};
export type EmployeeSalaryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EmployeeSalaryUpdateManyMutationInput, Prisma.EmployeeSalaryUncheckedUpdateManyInput>;
    where?: Prisma.EmployeeSalaryWhereInput;
    limit?: number;
};
export type EmployeeSalaryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeSalaryUpdateManyMutationInput, Prisma.EmployeeSalaryUncheckedUpdateManyInput>;
    where?: Prisma.EmployeeSalaryWhereInput;
    limit?: number;
    include?: Prisma.EmployeeSalaryIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type EmployeeSalaryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryInclude<ExtArgs> | null;
    where: Prisma.EmployeeSalaryWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeSalaryCreateInput, Prisma.EmployeeSalaryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EmployeeSalaryUpdateInput, Prisma.EmployeeSalaryUncheckedUpdateInput>;
};
export type EmployeeSalaryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryInclude<ExtArgs> | null;
    where: Prisma.EmployeeSalaryWhereUniqueInput;
};
export type EmployeeSalaryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeSalaryWhereInput;
    limit?: number;
};
export type EmployeeSalary$componentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type EmployeeSalaryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSalarySelect<ExtArgs> | null;
    omit?: Prisma.EmployeeSalaryOmit<ExtArgs> | null;
    include?: Prisma.EmployeeSalaryInclude<ExtArgs> | null;
};
