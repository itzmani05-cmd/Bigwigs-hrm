import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ProfessionalTaxRuleModel = runtime.Types.Result.DefaultSelection<Prisma.$ProfessionalTaxRulePayload>;
export type AggregateProfessionalTaxRule = {
    _count: ProfessionalTaxRuleCountAggregateOutputType | null;
    _avg: ProfessionalTaxRuleAvgAggregateOutputType | null;
    _sum: ProfessionalTaxRuleSumAggregateOutputType | null;
    _min: ProfessionalTaxRuleMinAggregateOutputType | null;
    _max: ProfessionalTaxRuleMaxAggregateOutputType | null;
};
export type ProfessionalTaxRuleAvgAggregateOutputType = {
    minimumSalary: runtime.Decimal | null;
    maximumSalary: runtime.Decimal | null;
    taxAmount: runtime.Decimal | null;
};
export type ProfessionalTaxRuleSumAggregateOutputType = {
    minimumSalary: runtime.Decimal | null;
    maximumSalary: runtime.Decimal | null;
    taxAmount: runtime.Decimal | null;
};
export type ProfessionalTaxRuleMinAggregateOutputType = {
    id: string | null;
    stateCode: string | null;
    authorityName: string | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    minimumSalary: runtime.Decimal | null;
    maximumSalary: runtime.Decimal | null;
    taxAmount: runtime.Decimal | null;
    frequency: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProfessionalTaxRuleMaxAggregateOutputType = {
    id: string | null;
    stateCode: string | null;
    authorityName: string | null;
    effectiveFrom: Date | null;
    effectiveTo: Date | null;
    minimumSalary: runtime.Decimal | null;
    maximumSalary: runtime.Decimal | null;
    taxAmount: runtime.Decimal | null;
    frequency: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProfessionalTaxRuleCountAggregateOutputType = {
    id: number;
    stateCode: number;
    authorityName: number;
    effectiveFrom: number;
    effectiveTo: number;
    minimumSalary: number;
    maximumSalary: number;
    taxAmount: number;
    frequency: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ProfessionalTaxRuleAvgAggregateInputType = {
    minimumSalary?: true;
    maximumSalary?: true;
    taxAmount?: true;
};
export type ProfessionalTaxRuleSumAggregateInputType = {
    minimumSalary?: true;
    maximumSalary?: true;
    taxAmount?: true;
};
export type ProfessionalTaxRuleMinAggregateInputType = {
    id?: true;
    stateCode?: true;
    authorityName?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    minimumSalary?: true;
    maximumSalary?: true;
    taxAmount?: true;
    frequency?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProfessionalTaxRuleMaxAggregateInputType = {
    id?: true;
    stateCode?: true;
    authorityName?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    minimumSalary?: true;
    maximumSalary?: true;
    taxAmount?: true;
    frequency?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProfessionalTaxRuleCountAggregateInputType = {
    id?: true;
    stateCode?: true;
    authorityName?: true;
    effectiveFrom?: true;
    effectiveTo?: true;
    minimumSalary?: true;
    maximumSalary?: true;
    taxAmount?: true;
    frequency?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ProfessionalTaxRuleAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfessionalTaxRuleWhereInput;
    orderBy?: Prisma.ProfessionalTaxRuleOrderByWithRelationInput | Prisma.ProfessionalTaxRuleOrderByWithRelationInput[];
    cursor?: Prisma.ProfessionalTaxRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProfessionalTaxRuleCountAggregateInputType;
    _avg?: ProfessionalTaxRuleAvgAggregateInputType;
    _sum?: ProfessionalTaxRuleSumAggregateInputType;
    _min?: ProfessionalTaxRuleMinAggregateInputType;
    _max?: ProfessionalTaxRuleMaxAggregateInputType;
};
export type GetProfessionalTaxRuleAggregateType<T extends ProfessionalTaxRuleAggregateArgs> = {
    [P in keyof T & keyof AggregateProfessionalTaxRule]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProfessionalTaxRule[P]> : Prisma.GetScalarType<T[P], AggregateProfessionalTaxRule[P]>;
};
export type ProfessionalTaxRuleGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfessionalTaxRuleWhereInput;
    orderBy?: Prisma.ProfessionalTaxRuleOrderByWithAggregationInput | Prisma.ProfessionalTaxRuleOrderByWithAggregationInput[];
    by: Prisma.ProfessionalTaxRuleScalarFieldEnum[] | Prisma.ProfessionalTaxRuleScalarFieldEnum;
    having?: Prisma.ProfessionalTaxRuleScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProfessionalTaxRuleCountAggregateInputType | true;
    _avg?: ProfessionalTaxRuleAvgAggregateInputType;
    _sum?: ProfessionalTaxRuleSumAggregateInputType;
    _min?: ProfessionalTaxRuleMinAggregateInputType;
    _max?: ProfessionalTaxRuleMaxAggregateInputType;
};
export type ProfessionalTaxRuleGroupByOutputType = {
    id: string;
    stateCode: string;
    authorityName: string | null;
    effectiveFrom: Date;
    effectiveTo: Date | null;
    minimumSalary: runtime.Decimal;
    maximumSalary: runtime.Decimal | null;
    taxAmount: runtime.Decimal;
    frequency: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: ProfessionalTaxRuleCountAggregateOutputType | null;
    _avg: ProfessionalTaxRuleAvgAggregateOutputType | null;
    _sum: ProfessionalTaxRuleSumAggregateOutputType | null;
    _min: ProfessionalTaxRuleMinAggregateOutputType | null;
    _max: ProfessionalTaxRuleMaxAggregateOutputType | null;
};
export type GetProfessionalTaxRuleGroupByPayload<T extends ProfessionalTaxRuleGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProfessionalTaxRuleGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProfessionalTaxRuleGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProfessionalTaxRuleGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProfessionalTaxRuleGroupByOutputType[P]>;
}>>;
export type ProfessionalTaxRuleWhereInput = {
    AND?: Prisma.ProfessionalTaxRuleWhereInput | Prisma.ProfessionalTaxRuleWhereInput[];
    OR?: Prisma.ProfessionalTaxRuleWhereInput[];
    NOT?: Prisma.ProfessionalTaxRuleWhereInput | Prisma.ProfessionalTaxRuleWhereInput[];
    id?: Prisma.UuidFilter<"ProfessionalTaxRule"> | string;
    stateCode?: Prisma.StringFilter<"ProfessionalTaxRule"> | string;
    authorityName?: Prisma.StringNullableFilter<"ProfessionalTaxRule"> | string | null;
    effectiveFrom?: Prisma.DateTimeFilter<"ProfessionalTaxRule"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"ProfessionalTaxRule"> | Date | string | null;
    minimumSalary?: Prisma.DecimalFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: Prisma.DecimalNullableFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount?: Prisma.DecimalFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency?: Prisma.StringFilter<"ProfessionalTaxRule"> | string;
    isActive?: Prisma.BoolFilter<"ProfessionalTaxRule"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"ProfessionalTaxRule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ProfessionalTaxRule"> | Date | string;
};
export type ProfessionalTaxRuleOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    stateCode?: Prisma.SortOrder;
    authorityName?: Prisma.SortOrderInput | Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    minimumSalary?: Prisma.SortOrder;
    maximumSalary?: Prisma.SortOrderInput | Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
    frequency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProfessionalTaxRuleWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ProfessionalTaxRuleWhereInput | Prisma.ProfessionalTaxRuleWhereInput[];
    OR?: Prisma.ProfessionalTaxRuleWhereInput[];
    NOT?: Prisma.ProfessionalTaxRuleWhereInput | Prisma.ProfessionalTaxRuleWhereInput[];
    stateCode?: Prisma.StringFilter<"ProfessionalTaxRule"> | string;
    authorityName?: Prisma.StringNullableFilter<"ProfessionalTaxRule"> | string | null;
    effectiveFrom?: Prisma.DateTimeFilter<"ProfessionalTaxRule"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableFilter<"ProfessionalTaxRule"> | Date | string | null;
    minimumSalary?: Prisma.DecimalFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: Prisma.DecimalNullableFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount?: Prisma.DecimalFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency?: Prisma.StringFilter<"ProfessionalTaxRule"> | string;
    isActive?: Prisma.BoolFilter<"ProfessionalTaxRule"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"ProfessionalTaxRule"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ProfessionalTaxRule"> | Date | string;
}, "id">;
export type ProfessionalTaxRuleOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    stateCode?: Prisma.SortOrder;
    authorityName?: Prisma.SortOrderInput | Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrderInput | Prisma.SortOrder;
    minimumSalary?: Prisma.SortOrder;
    maximumSalary?: Prisma.SortOrderInput | Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
    frequency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ProfessionalTaxRuleCountOrderByAggregateInput;
    _avg?: Prisma.ProfessionalTaxRuleAvgOrderByAggregateInput;
    _max?: Prisma.ProfessionalTaxRuleMaxOrderByAggregateInput;
    _min?: Prisma.ProfessionalTaxRuleMinOrderByAggregateInput;
    _sum?: Prisma.ProfessionalTaxRuleSumOrderByAggregateInput;
};
export type ProfessionalTaxRuleScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProfessionalTaxRuleScalarWhereWithAggregatesInput | Prisma.ProfessionalTaxRuleScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProfessionalTaxRuleScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProfessionalTaxRuleScalarWhereWithAggregatesInput | Prisma.ProfessionalTaxRuleScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ProfessionalTaxRule"> | string;
    stateCode?: Prisma.StringWithAggregatesFilter<"ProfessionalTaxRule"> | string;
    authorityName?: Prisma.StringNullableWithAggregatesFilter<"ProfessionalTaxRule"> | string | null;
    effectiveFrom?: Prisma.DateTimeWithAggregatesFilter<"ProfessionalTaxRule"> | Date | string;
    effectiveTo?: Prisma.DateTimeNullableWithAggregatesFilter<"ProfessionalTaxRule"> | Date | string | null;
    minimumSalary?: Prisma.DecimalWithAggregatesFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: Prisma.DecimalNullableWithAggregatesFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount?: Prisma.DecimalWithAggregatesFilter<"ProfessionalTaxRule"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency?: Prisma.StringWithAggregatesFilter<"ProfessionalTaxRule"> | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"ProfessionalTaxRule"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ProfessionalTaxRule"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ProfessionalTaxRule"> | Date | string;
};
export type ProfessionalTaxRuleCreateInput = {
    id?: string;
    stateCode: string;
    authorityName?: string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    minimumSalary: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProfessionalTaxRuleUncheckedCreateInput = {
    id?: string;
    stateCode: string;
    authorityName?: string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    minimumSalary: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProfessionalTaxRuleUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stateCode?: Prisma.StringFieldUpdateOperationsInput | string;
    authorityName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    minimumSalary?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProfessionalTaxRuleUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stateCode?: Prisma.StringFieldUpdateOperationsInput | string;
    authorityName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    minimumSalary?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProfessionalTaxRuleCreateManyInput = {
    id?: string;
    stateCode: string;
    authorityName?: string | null;
    effectiveFrom: Date | string;
    effectiveTo?: Date | string | null;
    minimumSalary: runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProfessionalTaxRuleUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stateCode?: Prisma.StringFieldUpdateOperationsInput | string;
    authorityName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    minimumSalary?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProfessionalTaxRuleUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stateCode?: Prisma.StringFieldUpdateOperationsInput | string;
    authorityName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    effectiveFrom?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    effectiveTo?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    minimumSalary?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    maximumSalary?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    frequency?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProfessionalTaxRuleCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    stateCode?: Prisma.SortOrder;
    authorityName?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    minimumSalary?: Prisma.SortOrder;
    maximumSalary?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
    frequency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProfessionalTaxRuleAvgOrderByAggregateInput = {
    minimumSalary?: Prisma.SortOrder;
    maximumSalary?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
};
export type ProfessionalTaxRuleMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    stateCode?: Prisma.SortOrder;
    authorityName?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    minimumSalary?: Prisma.SortOrder;
    maximumSalary?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
    frequency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProfessionalTaxRuleMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    stateCode?: Prisma.SortOrder;
    authorityName?: Prisma.SortOrder;
    effectiveFrom?: Prisma.SortOrder;
    effectiveTo?: Prisma.SortOrder;
    minimumSalary?: Prisma.SortOrder;
    maximumSalary?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
    frequency?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProfessionalTaxRuleSumOrderByAggregateInput = {
    minimumSalary?: Prisma.SortOrder;
    maximumSalary?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
};
export type ProfessionalTaxRuleSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    stateCode?: boolean;
    authorityName?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    minimumSalary?: boolean;
    maximumSalary?: boolean;
    taxAmount?: boolean;
    frequency?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["professionalTaxRule"]>;
export type ProfessionalTaxRuleSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    stateCode?: boolean;
    authorityName?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    minimumSalary?: boolean;
    maximumSalary?: boolean;
    taxAmount?: boolean;
    frequency?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["professionalTaxRule"]>;
export type ProfessionalTaxRuleSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    stateCode?: boolean;
    authorityName?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    minimumSalary?: boolean;
    maximumSalary?: boolean;
    taxAmount?: boolean;
    frequency?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["professionalTaxRule"]>;
export type ProfessionalTaxRuleSelectScalar = {
    id?: boolean;
    stateCode?: boolean;
    authorityName?: boolean;
    effectiveFrom?: boolean;
    effectiveTo?: boolean;
    minimumSalary?: boolean;
    maximumSalary?: boolean;
    taxAmount?: boolean;
    frequency?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ProfessionalTaxRuleOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "stateCode" | "authorityName" | "effectiveFrom" | "effectiveTo" | "minimumSalary" | "maximumSalary" | "taxAmount" | "frequency" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["professionalTaxRule"]>;
export type $ProfessionalTaxRulePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ProfessionalTaxRule";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        stateCode: string;
        authorityName: string | null;
        effectiveFrom: Date;
        effectiveTo: Date | null;
        minimumSalary: runtime.Decimal;
        maximumSalary: runtime.Decimal | null;
        taxAmount: runtime.Decimal;
        frequency: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["professionalTaxRule"]>;
    composites: {};
};
export type ProfessionalTaxRuleGetPayload<S extends boolean | null | undefined | ProfessionalTaxRuleDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload, S>;
export type ProfessionalTaxRuleCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProfessionalTaxRuleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProfessionalTaxRuleCountAggregateInputType | true;
};
export interface ProfessionalTaxRuleDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ProfessionalTaxRule'];
        meta: {
            name: 'ProfessionalTaxRule';
        };
    };
    findUnique<T extends ProfessionalTaxRuleFindUniqueArgs>(args: Prisma.SelectSubset<T, ProfessionalTaxRuleFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProfessionalTaxRuleClient<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProfessionalTaxRuleFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProfessionalTaxRuleFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProfessionalTaxRuleClient<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProfessionalTaxRuleFindFirstArgs>(args?: Prisma.SelectSubset<T, ProfessionalTaxRuleFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProfessionalTaxRuleClient<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProfessionalTaxRuleFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProfessionalTaxRuleFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProfessionalTaxRuleClient<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProfessionalTaxRuleFindManyArgs>(args?: Prisma.SelectSubset<T, ProfessionalTaxRuleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProfessionalTaxRuleCreateArgs>(args: Prisma.SelectSubset<T, ProfessionalTaxRuleCreateArgs<ExtArgs>>): Prisma.Prisma__ProfessionalTaxRuleClient<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProfessionalTaxRuleCreateManyArgs>(args?: Prisma.SelectSubset<T, ProfessionalTaxRuleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProfessionalTaxRuleCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProfessionalTaxRuleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProfessionalTaxRuleDeleteArgs>(args: Prisma.SelectSubset<T, ProfessionalTaxRuleDeleteArgs<ExtArgs>>): Prisma.Prisma__ProfessionalTaxRuleClient<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProfessionalTaxRuleUpdateArgs>(args: Prisma.SelectSubset<T, ProfessionalTaxRuleUpdateArgs<ExtArgs>>): Prisma.Prisma__ProfessionalTaxRuleClient<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProfessionalTaxRuleDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProfessionalTaxRuleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProfessionalTaxRuleUpdateManyArgs>(args: Prisma.SelectSubset<T, ProfessionalTaxRuleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProfessionalTaxRuleUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProfessionalTaxRuleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProfessionalTaxRuleUpsertArgs>(args: Prisma.SelectSubset<T, ProfessionalTaxRuleUpsertArgs<ExtArgs>>): Prisma.Prisma__ProfessionalTaxRuleClient<runtime.Types.Result.GetResult<Prisma.$ProfessionalTaxRulePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProfessionalTaxRuleCountArgs>(args?: Prisma.Subset<T, ProfessionalTaxRuleCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProfessionalTaxRuleCountAggregateOutputType> : number>;
    aggregate<T extends ProfessionalTaxRuleAggregateArgs>(args: Prisma.Subset<T, ProfessionalTaxRuleAggregateArgs>): Prisma.PrismaPromise<GetProfessionalTaxRuleAggregateType<T>>;
    groupBy<T extends ProfessionalTaxRuleGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProfessionalTaxRuleGroupByArgs['orderBy'];
    } : {
        orderBy?: ProfessionalTaxRuleGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProfessionalTaxRuleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProfessionalTaxRuleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProfessionalTaxRuleFieldRefs;
}
export interface Prisma__ProfessionalTaxRuleClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProfessionalTaxRuleFieldRefs {
    readonly id: Prisma.FieldRef<"ProfessionalTaxRule", 'String'>;
    readonly stateCode: Prisma.FieldRef<"ProfessionalTaxRule", 'String'>;
    readonly authorityName: Prisma.FieldRef<"ProfessionalTaxRule", 'String'>;
    readonly effectiveFrom: Prisma.FieldRef<"ProfessionalTaxRule", 'DateTime'>;
    readonly effectiveTo: Prisma.FieldRef<"ProfessionalTaxRule", 'DateTime'>;
    readonly minimumSalary: Prisma.FieldRef<"ProfessionalTaxRule", 'Decimal'>;
    readonly maximumSalary: Prisma.FieldRef<"ProfessionalTaxRule", 'Decimal'>;
    readonly taxAmount: Prisma.FieldRef<"ProfessionalTaxRule", 'Decimal'>;
    readonly frequency: Prisma.FieldRef<"ProfessionalTaxRule", 'String'>;
    readonly isActive: Prisma.FieldRef<"ProfessionalTaxRule", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"ProfessionalTaxRule", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ProfessionalTaxRule", 'DateTime'>;
}
export type ProfessionalTaxRuleFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    where: Prisma.ProfessionalTaxRuleWhereUniqueInput;
};
export type ProfessionalTaxRuleFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    where: Prisma.ProfessionalTaxRuleWhereUniqueInput;
};
export type ProfessionalTaxRuleFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    where?: Prisma.ProfessionalTaxRuleWhereInput;
    orderBy?: Prisma.ProfessionalTaxRuleOrderByWithRelationInput | Prisma.ProfessionalTaxRuleOrderByWithRelationInput[];
    cursor?: Prisma.ProfessionalTaxRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProfessionalTaxRuleScalarFieldEnum | Prisma.ProfessionalTaxRuleScalarFieldEnum[];
};
export type ProfessionalTaxRuleFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    where?: Prisma.ProfessionalTaxRuleWhereInput;
    orderBy?: Prisma.ProfessionalTaxRuleOrderByWithRelationInput | Prisma.ProfessionalTaxRuleOrderByWithRelationInput[];
    cursor?: Prisma.ProfessionalTaxRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProfessionalTaxRuleScalarFieldEnum | Prisma.ProfessionalTaxRuleScalarFieldEnum[];
};
export type ProfessionalTaxRuleFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    where?: Prisma.ProfessionalTaxRuleWhereInput;
    orderBy?: Prisma.ProfessionalTaxRuleOrderByWithRelationInput | Prisma.ProfessionalTaxRuleOrderByWithRelationInput[];
    cursor?: Prisma.ProfessionalTaxRuleWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProfessionalTaxRuleScalarFieldEnum | Prisma.ProfessionalTaxRuleScalarFieldEnum[];
};
export type ProfessionalTaxRuleCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProfessionalTaxRuleCreateInput, Prisma.ProfessionalTaxRuleUncheckedCreateInput>;
};
export type ProfessionalTaxRuleCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProfessionalTaxRuleCreateManyInput | Prisma.ProfessionalTaxRuleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProfessionalTaxRuleCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    data: Prisma.ProfessionalTaxRuleCreateManyInput | Prisma.ProfessionalTaxRuleCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProfessionalTaxRuleUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProfessionalTaxRuleUpdateInput, Prisma.ProfessionalTaxRuleUncheckedUpdateInput>;
    where: Prisma.ProfessionalTaxRuleWhereUniqueInput;
};
export type ProfessionalTaxRuleUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProfessionalTaxRuleUpdateManyMutationInput, Prisma.ProfessionalTaxRuleUncheckedUpdateManyInput>;
    where?: Prisma.ProfessionalTaxRuleWhereInput;
    limit?: number;
};
export type ProfessionalTaxRuleUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProfessionalTaxRuleUpdateManyMutationInput, Prisma.ProfessionalTaxRuleUncheckedUpdateManyInput>;
    where?: Prisma.ProfessionalTaxRuleWhereInput;
    limit?: number;
};
export type ProfessionalTaxRuleUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    where: Prisma.ProfessionalTaxRuleWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProfessionalTaxRuleCreateInput, Prisma.ProfessionalTaxRuleUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProfessionalTaxRuleUpdateInput, Prisma.ProfessionalTaxRuleUncheckedUpdateInput>;
};
export type ProfessionalTaxRuleDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
    where: Prisma.ProfessionalTaxRuleWhereUniqueInput;
};
export type ProfessionalTaxRuleDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProfessionalTaxRuleWhereInput;
    limit?: number;
};
export type ProfessionalTaxRuleDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProfessionalTaxRuleSelect<ExtArgs> | null;
    omit?: Prisma.ProfessionalTaxRuleOmit<ExtArgs> | null;
};
