import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayrollStatutoryRuleModel = runtime.Types.Result.DefaultSelection<Prisma.$PayrollStatutoryRulePayload>;
export type AggregatePayrollStatutoryRule = {
    _count: PayrollStatutoryRuleCountAggregateOutputType | null;
    _avg: PayrollStatutoryRuleAvgAggregateOutputType | null;
    _sum: PayrollStatutoryRuleSumAggregateOutputType | null;
    _min: PayrollStatutoryRuleMinAggregateOutputType | null;
    _max: PayrollStatutoryRuleMaxAggregateOutputType | null;
};
export type PayrollStatutoryRuleAvgAggregateOutputType = {
    employeeRate: runtime.Decimal | null;
    employerRate: runtime.Decimal | null;
    wageCeiling: runtime.Decimal | null;
};
export type PayrollStatutoryRuleSumAggregateOutputType = {
    employeeRate: runtime.Decimal | null;
    employerRate: runtime.Decimal | null;
    wageCeiling: runtime.Decimal | null;
};
export type PayrollStatutoryRuleMinAggregateOutputType = {
    id: string | null;
    type: $Enums.StatutoryType | null;
    name: string | null;
    ruleVersion: string | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    employeeRate: runtime.Decimal | null;
    employerRate: runtime.Decimal | null;
    wageCeiling: runtime.Decimal | null;
    isActive: boolean | null;
    notes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollStatutoryRuleMaxAggregateOutputType = {
    id: string | null;
    type: $Enums.StatutoryType | null;
    name: string | null;
    ruleVersion: string | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    employeeRate: runtime.Decimal | null;
    employerRate: runtime.Decimal | null;
    wageCeiling: runtime.Decimal | null;
    isActive: boolean | null;
    notes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollStatutoryRuleCountAggregateOutputType = {
    id: number;
    type: number;
    name: number;
    ruleVersion: number;
    effectiveFrom: number;
    effectiveTo: number;
    employeeRate: number;
    employerRate: number;
    wageCeiling: number;
    isActive: number;
    notes: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PayrollStatutoryRuleAvgAggregateInputType = {
    employeeRate?: true;
    employerRate?: true;
    wageCeiling?: true;
};
export type PayrollStatutoryRuleSumAggregateInputType = {
    employeeRate?: true;
    employerRate?: true;
    wageCeiling?: true;
};
export type PayrollStatutoryRuleMinAggregateInputType = {
    id?: true;
    type?: true;
    name?: true;
    ruleVersion?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    employeeRate?: true;
    employerRate?: true;
    wageCeiling?: true;
    isActive?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollStatutoryRuleMaxAggregateInputType = {
    id?: true;
    type?: true;
    name?: true;
    ruleVersion?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    employeeRate?: true;
    employerRate?: true;
    wageCeiling?: true;
    isActive?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollStatutoryRuleCountAggregateInputType = {
    id?: true;
    type?: true;
    name?: true;
    ruleVersion?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    employeeRate?: true;
    employerRate?: true;
    wageCeiling?: true;
    isActive?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PayrollStatutoryRuleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollStatutoryRuleWhereInput;
    orderBy?: Prisma.PayrollStatutoryRuleOrderByWithRelationInput | Prisma.PayrollStatutoryRuleOrderByWithRelationInput[];
    cursor?: Prisma.PayrollStatutoryRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayrollStatutoryRuleCountAggregateInputType;
    _avg?: PayrollStatutoryRuleAvgAggregateInputType;
    _sum?: PayrollStatutoryRuleSumAggregateInputType;
    _min?: PayrollStatutoryRuleMinAggregateInputType;
    _max?: PayrollStatutoryRuleMaxAggregateInputType;
};
export type GetPayrollStatutoryRuleAggregateType<T extends PayrollStatutoryRuleAggregateArgs> = {
    [P in keyof T & keyof AggregatePayrollStatutoryRule]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayrollStatutoryRule[P]> : Prisma.GetScalarType<T[P], AggregatePayrollStatutoryRule[P]>;
};
export type PayrollStatutoryRuleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollStatutoryRuleWhereInput;
    orderBy?: Prisma.PayrollStatutoryRuleOrderByWithAggregationInput | Prisma.PayrollStatutoryRuleOrderByWithAggregationInput[];
    by: Prisma.PayrollStatutoryRuleScalarFieldEnum[] | Prisma.PayrollStatutoryRuleScalarFieldEnum;
    having?: Prisma.PayrollStatutoryRuleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayrollStatutoryRuleCountAggregateInputType | true;
    _avg?: PayrollStatutoryRuleAvgAggregateInputType;
    _sum?: PayrollStatutoryRuleSumAggregateInputType;
    _min?: PayrollStatutoryRuleMinAggregateInputType;
    _max?: PayrollStatutoryRuleMaxAggregateInputType;
};
export type PayrollStatutoryRuleGroupByOutputType = {
    id: string;
    type: $Enums.StatutoryType;
    name: string;
    ruleVersion: string;
    effectiveFrom: Date;
    effectiveTo: Date | null;
    employeeRate: runtime.Decimal | null;
    employerRate: runtime.Decimal | null;
    wageCeiling: runtime.Decimal | null;
    isActive: boolean;
    notes: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: PayrollStatutoryRuleCountAggregateOutputType | null;
    _avg: PayrollStatutoryRuleAvgAggregateOutputType | null;
    _sum: PayrollStatutoryRuleSumAggregateOutputType | null;
    _min: PayrollStatutoryRuleMinAggregateOutputType | null;
    _max: PayrollStatutoryRuleMaxAggregateOutputType | null;
};
export type GetPayrollStatutoryRuleGroupByPayload<T extends PayrollStatutoryRuleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayrollStatutoryRuleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayrollStatutoryRuleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayrollStatutoryRuleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayrollStatutoryRuleGroupByOutputType[P]>;
}>>;
export type PayrollStatutoryRuleWhereInput = {
    AND?: Prisma.PayrollStatutoryRuleWhereInput | Prisma.PayrollStatutoryRuleWhereInput[];
    OR?: Prisma.PayrollStatutoryRuleWhereInput[];
    NOT?: Prisma.PayrollStatutoryRuleWhereInput | Prisma.PayrollStatutoryRuleWhereInput[];
    id?: Prisma.UuidFilter<"PayrollStatutoryRule"> | string;
    type?: Prisma.EnumStatutoryTypeFilter<"PayrollStatutoryRule"> | $Enums.StatutoryType;
    name?: Prisma.StringFilter<"PayrollStatutoryRule"> | string;
    ruleVersion?: Prisma.StringFilter<"PayrollStatutoryRule"> | string;
    effectiveFrom?: Prisma.DateTimeFilter<"PayrollStatutoryRule"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"PayrollStatutoryRule"> | Date | string | null;
    employeeRate?: Prisma.DecimalNullableFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: Prisma.DecimalNullableFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: Prisma.DecimalNullableFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: Prisma.BoolFilter<"PayrollStatutoryRule"> | boolean;
    notes?: Prisma.StringNullableFilter<"PayrollStatutoryRule"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollStatutoryRule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollStatutoryRule"> | Date | string;
};
export type PayrollStatutoryRuleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    employeeRate?: Prisma.SortOrderInput | Prisma.SortOrder;
    employerRate?: Prisma.SortOrderInput | Prisma.SortOrder;
    wageCeiling?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollStatutoryRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PayrollStatutoryRuleWhereInput | Prisma.PayrollStatutoryRuleWhereInput[];
    OR?: Prisma.PayrollStatutoryRuleWhereInput[];
    NOT?: Prisma.PayrollStatutoryRuleWhereInput | Prisma.PayrollStatutoryRuleWhereInput[];
    type?: Prisma.EnumStatutoryTypeFilter<"PayrollStatutoryRule"> | $Enums.StatutoryType;
    name?: Prisma.StringFilter<"PayrollStatutoryRule"> | string;
    ruleVersion?: Prisma.StringFilter<"PayrollStatutoryRule"> | string;
    effectiveFrom?: Prisma.DateTimeFilter<"PayrollStatutoryRule"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"PayrollStatutoryRule"> | Date | string | null;
    employeeRate?: Prisma.DecimalNullableFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: Prisma.DecimalNullableFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: Prisma.DecimalNullableFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: Prisma.BoolFilter<"PayrollStatutoryRule"> | boolean;
    notes?: Prisma.StringNullableFilter<"PayrollStatutoryRule"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollStatutoryRule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollStatutoryRule"> | Date | string;
}, "id">;
export type PayrollStatutoryRuleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    employeeRate?: Prisma.SortOrderInput | Prisma.SortOrder;
    employerRate?: Prisma.SortOrderInput | Prisma.SortOrder;
    wageCeiling?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PayrollStatutoryRuleCountOrderByAggregateInput;
    _avg?: Prisma.PayrollStatutoryRuleAvgOrderByAggregateInput;
    _max?: Prisma.PayrollStatutoryRuleMaxOrderByAggregateInput;
    _min?: Prisma.PayrollStatutoryRuleMinOrderByAggregateInput;
    _sum?: Prisma.PayrollStatutoryRuleSumOrderByAggregateInput;
};
export type PayrollStatutoryRuleScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayrollStatutoryRuleScalarWhereWithAggregatesInput | Prisma.PayrollStatutoryRuleScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayrollStatutoryRuleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayrollStatutoryRuleScalarWhereWithAggregatesInput | Prisma.PayrollStatutoryRuleScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PayrollStatutoryRule"> | string;
    type?: Prisma.EnumStatutoryTypeWithAggregatesFilter<"PayrollStatutoryRule"> | $Enums.StatutoryType;
    name?: Prisma.StringWithAggregatesFilter<"PayrollStatutoryRule"> | string;
    ruleVersion?: Prisma.StringWithAggregatesFilter<"PayrollStatutoryRule"> | string;
    effectiveFrom?: Prisma.DateTimeWithAggregatesFilter<"PayrollStatutoryRule"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableWithAggregatesFilter<"PayrollStatutoryRule"> | Date | string | null;
    employeeRate?: Prisma.DecimalNullableWithAggregatesFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: Prisma.DecimalNullableWithAggregatesFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: Prisma.DecimalNullableWithAggregatesFilter<"PayrollStatutoryRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"PayrollStatutoryRule"> | boolean;
    notes?: Prisma.StringNullableWithAggregatesFilter<"PayrollStatutoryRule"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollStatutoryRule"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollStatutoryRule"> | Date | string;
};
export type PayrollStatutoryRuleCreateInput = {
    id?: string;
    type: $Enums.StatutoryType;
    name: string;
    ruleVersion: string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    employeeRate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: boolean;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollStatutoryRuleUncheckedCreateInput = {
    id?: string;
    type: $Enums.StatutoryType;
    name: string;
    ruleVersion: string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    employeeRate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: boolean;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollStatutoryRuleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleVersion?: Prisma.StringFieldUpdateOperationsInput | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    employeeRate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollStatutoryRuleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleVersion?: Prisma.StringFieldUpdateOperationsInput | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    employeeRate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollStatutoryRuleCreateManyInput = {
    id?: string;
    type: $Enums.StatutoryType;
    name: string;
    ruleVersion: string;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    employeeRate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: boolean;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollStatutoryRuleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleVersion?: Prisma.StringFieldUpdateOperationsInput | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    employeeRate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollStatutoryRuleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumStatutoryTypeFieldUpdateOperationsInput | $Enums.StatutoryType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ruleVersion?: Prisma.StringFieldUpdateOperationsInput | string;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    employeeRate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    employerRate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    wageCeiling?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollStatutoryRuleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    employeeRate?: Prisma.SortOrder;
    employerRate?: Prisma.SortOrder;
    wageCeiling?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollStatutoryRuleAvgOrderByAggregateInput = {
    employeeRate?: Prisma.SortOrder;
    employerRate?: Prisma.SortOrder;
    wageCeiling?: Prisma.SortOrder;
};
export type PayrollStatutoryRuleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    employeeRate?: Prisma.SortOrder;
    employerRate?: Prisma.SortOrder;
    wageCeiling?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollStatutoryRuleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ruleVersion?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    employeeRate?: Prisma.SortOrder;
    employerRate?: Prisma.SortOrder;
    wageCeiling?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollStatutoryRuleSumOrderByAggregateInput = {
    employeeRate?: Prisma.SortOrder;
    employerRate?: Prisma.SortOrder;
    wageCeiling?: Prisma.SortOrder;
};
export type PayrollStatutoryRuleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    name?: boolean;
    ruleVersion?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    employeeRate?: boolean;
    employerRate?: boolean;
    wageCeiling?: boolean;
    isActive?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["payrollStatutoryRule"]>;
export type PayrollStatutoryRuleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    name?: boolean;
    ruleVersion?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    employeeRate?: boolean;
    employerRate?: boolean;
    wageCeiling?: boolean;
    isActive?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["payrollStatutoryRule"]>;
export type PayrollStatutoryRuleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    name?: boolean;
    ruleVersion?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    employeeRate?: boolean;
    employerRate?: boolean;
    wageCeiling?: boolean;
    isActive?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["payrollStatutoryRule"]>;
export type PayrollStatutoryRuleSelectScalar = {
    id?: boolean;
    type?: boolean;
    name?: boolean;
    ruleVersion?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    employeeRate?: boolean;
    employerRate?: boolean;
    wageCeiling?: boolean;
    isActive?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PayrollStatutoryRuleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "type" | "name" | "ruleVersion" | "effectiveFrom" | "effectiveTo" | "employeeRate" | "employerRate" | "wageCeiling" | "isActive" | "notes" | "createdAt" | "updatedAt", ExtArgs["result"]["payrollStatutoryRule"]>;
export type $PayrollStatutoryRulePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PayrollStatutoryRule";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        type: $Enums.StatutoryType;
        name: string;
        ruleVersion: string;
        effectiveFrom: Date;
        effectiveTo: Date | null;
        employeeRate: runtime.Decimal | null;
        employerRate: runtime.Decimal | null;
        wageCeiling: runtime.Decimal | null;
        isActive: boolean;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["payrollStatutoryRule"]>;
    composites: {};
};
export type PayrollStatutoryRuleGetPayload<S extends boolean | null | undefined | PayrollStatutoryRuleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload, S>;
export type PayrollStatutoryRuleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayrollStatutoryRuleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayrollStatutoryRuleCountAggregateInputType | true;
};
export interface PayrollStatutoryRuleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PayrollStatutoryRule'];
        meta: {
            name: 'PayrollStatutoryRule';
        };
    };
    findUnique<T extends PayrollStatutoryRuleFindUniqueArgs>(args: Prisma.SelectSubset<T, PayrollStatutoryRuleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayrollStatutoryRuleClient<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayrollStatutoryRuleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayrollStatutoryRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollStatutoryRuleClient<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayrollStatutoryRuleFindFirstArgs>(args?: Prisma.SelectSubset<T, PayrollStatutoryRuleFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayrollStatutoryRuleClient<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayrollStatutoryRuleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayrollStatutoryRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollStatutoryRuleClient<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayrollStatutoryRuleFindManyArgs>(args?: Prisma.SelectSubset<T, PayrollStatutoryRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayrollStatutoryRuleCreateArgs>(args: Prisma.SelectSubset<T, PayrollStatutoryRuleCreateArgs<ExtArgs>>): Prisma.Prisma__PayrollStatutoryRuleClient<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayrollStatutoryRuleCreateManyArgs>(args?: Prisma.SelectSubset<T, PayrollStatutoryRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayrollStatutoryRuleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayrollStatutoryRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayrollStatutoryRuleDeleteArgs>(args: Prisma.SelectSubset<T, PayrollStatutoryRuleDeleteArgs<ExtArgs>>): Prisma.Prisma__PayrollStatutoryRuleClient<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayrollStatutoryRuleUpdateArgs>(args: Prisma.SelectSubset<T, PayrollStatutoryRuleUpdateArgs<ExtArgs>>): Prisma.Prisma__PayrollStatutoryRuleClient<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayrollStatutoryRuleDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayrollStatutoryRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayrollStatutoryRuleUpdateManyArgs>(args: Prisma.SelectSubset<T, PayrollStatutoryRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayrollStatutoryRuleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayrollStatutoryRuleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayrollStatutoryRuleUpsertArgs>(args: Prisma.SelectSubset<T, PayrollStatutoryRuleUpsertArgs<ExtArgs>>): Prisma.Prisma__PayrollStatutoryRuleClient<runtime.Types.Result.GetResult<Prisma.$PayrollStatutoryRulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayrollStatutoryRuleCountArgs>(args?: Prisma.Subset<T, PayrollStatutoryRuleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayrollStatutoryRuleCountAggregateOutputType> : number>;
    aggregate<T extends PayrollStatutoryRuleAggregateArgs>(args: Prisma.Subset<T, PayrollStatutoryRuleAggregateArgs>): Prisma.PrismaPromise<GetPayrollStatutoryRuleAggregateType<T>>;
    groupBy<T extends PayrollStatutoryRuleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayrollStatutoryRuleGroupByArgs['orderBy'];
    } : {
        orderBy?: PayrollStatutoryRuleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayrollStatutoryRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayrollStatutoryRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayrollStatutoryRuleFieldRefs;
}
export interface Prisma__PayrollStatutoryRuleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayrollStatutoryRuleFieldRefs {
    readonly id: Prisma.FieldRef<"PayrollStatutoryRule", 'String'>;
    readonly type: Prisma.FieldRef<"PayrollStatutoryRule", 'StatutoryType'>;
    readonly name: Prisma.FieldRef<"PayrollStatutoryRule", 'String'>;
    readonly ruleVersion: Prisma.FieldRef<"PayrollStatutoryRule", 'String'>;
    readonly effectiveFrom: Prisma.FieldRef<"PayrollStatutoryRule", 'DateTime'>;
    readonly effectiveTo: Prisma.FieldRef<"PayrollStatutoryRule", 'DateTime'>;
    readonly employeeRate: Prisma.FieldRef<"PayrollStatutoryRule", 'Decimal'>;
    readonly employerRate: Prisma.FieldRef<"PayrollStatutoryRule", 'Decimal'>;
    readonly wageCeiling: Prisma.FieldRef<"PayrollStatutoryRule", 'Decimal'>;
    readonly isActive: Prisma.FieldRef<"PayrollStatutoryRule", 'Boolean'>;
    readonly notes: Prisma.FieldRef<"PayrollStatutoryRule", 'String'>;
    readonly createdAt: Prisma.FieldRef<"PayrollStatutoryRule", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"PayrollStatutoryRule", 'DateTime'>;
}
export type PayrollStatutoryRuleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    where: Prisma.PayrollStatutoryRuleWhereUniqueInput;
};
export type PayrollStatutoryRuleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    where: Prisma.PayrollStatutoryRuleWhereUniqueInput;
};
export type PayrollStatutoryRuleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    where?: Prisma.PayrollStatutoryRuleWhereInput;
    orderBy?: Prisma.PayrollStatutoryRuleOrderByWithRelationInput | Prisma.PayrollStatutoryRuleOrderByWithRelationInput[];
    cursor?: Prisma.PayrollStatutoryRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollStatutoryRuleScalarFieldEnum | Prisma.PayrollStatutoryRuleScalarFieldEnum[];
};
export type PayrollStatutoryRuleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    where?: Prisma.PayrollStatutoryRuleWhereInput;
    orderBy?: Prisma.PayrollStatutoryRuleOrderByWithRelationInput | Prisma.PayrollStatutoryRuleOrderByWithRelationInput[];
    cursor?: Prisma.PayrollStatutoryRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollStatutoryRuleScalarFieldEnum | Prisma.PayrollStatutoryRuleScalarFieldEnum[];
};
export type PayrollStatutoryRuleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    where?: Prisma.PayrollStatutoryRuleWhereInput;
    orderBy?: Prisma.PayrollStatutoryRuleOrderByWithRelationInput | Prisma.PayrollStatutoryRuleOrderByWithRelationInput[];
    cursor?: Prisma.PayrollStatutoryRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollStatutoryRuleScalarFieldEnum | Prisma.PayrollStatutoryRuleScalarFieldEnum[];
};
export type PayrollStatutoryRuleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollStatutoryRuleCreateInput, Prisma.PayrollStatutoryRuleUncheckedCreateInput>;
};
export type PayrollStatutoryRuleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayrollStatutoryRuleCreateManyInput | Prisma.PayrollStatutoryRuleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollStatutoryRuleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    data: Prisma.PayrollStatutoryRuleCreateManyInput | Prisma.PayrollStatutoryRuleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollStatutoryRuleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollStatutoryRuleUpdateInput, Prisma.PayrollStatutoryRuleUncheckedUpdateInput>;
    where: Prisma.PayrollStatutoryRuleWhereUniqueInput;
};
export type PayrollStatutoryRuleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayrollStatutoryRuleUpdateManyMutationInput, Prisma.PayrollStatutoryRuleUncheckedUpdateManyInput>;
    where?: Prisma.PayrollStatutoryRuleWhereInput;
    limit?: number;
};
export type PayrollStatutoryRuleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollStatutoryRuleUpdateManyMutationInput, Prisma.PayrollStatutoryRuleUncheckedUpdateManyInput>;
    where?: Prisma.PayrollStatutoryRuleWhereInput;
    limit?: number;
};
export type PayrollStatutoryRuleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    where: Prisma.PayrollStatutoryRuleWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollStatutoryRuleCreateInput, Prisma.PayrollStatutoryRuleUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayrollStatutoryRuleUpdateInput, Prisma.PayrollStatutoryRuleUncheckedUpdateInput>;
};
export type PayrollStatutoryRuleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
    where: Prisma.PayrollStatutoryRuleWhereUniqueInput;
};
export type PayrollStatutoryRuleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollStatutoryRuleWhereInput;
    limit?: number;
};
export type PayrollStatutoryRuleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollStatutoryRuleSelect<ExtArgs> | null;
    omit?: Prisma.PayrollStatutoryRuleOmit<ExtArgs> | null;
};
