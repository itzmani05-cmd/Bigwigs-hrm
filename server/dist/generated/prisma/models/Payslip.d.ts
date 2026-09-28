import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayslipModel = runtime.Types.Result.DefaultSelection<Prisma.$PayslipPayload>;
export type AggregatePayslip = {
    _count: PayslipCountAggregateOutputType | null;
    _min: PayslipMinAggregateOutputType | null;
    _max: PayslipMaxAggregateOutputType | null;
};
export type PayslipMinAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    payslipNumber: string | null;
    status: $Enums.PayslipStatus | null;
    generatedAt: Date | null;
    publishedAt: Date | null;
    filePath: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayslipMaxAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    payslipNumber: string | null;
    status: $Enums.PayslipStatus | null;
    generatedAt: Date | null;
    publishedAt: Date | null;
    filePath: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayslipCountAggregateOutputType = {
    id: number;
    payrollItemId: number;
    payslipNumber: number;
    status: number;
    generatedAt: number;
    publishedAt: number;
    filePath: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PayslipMinAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    payslipNumber?: true;
    status?: true;
    generatedAt?: true;
    publishedAt?: true;
    filePath?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayslipMaxAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    payslipNumber?: true;
    status?: true;
    generatedAt?: true;
    publishedAt?: true;
    filePath?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayslipCountAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    payslipNumber?: true;
    status?: true;
    generatedAt?: true;
    publishedAt?: true;
    filePath?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PayslipAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayslipWhereInput;
    orderBy?: Prisma.PayslipOrderByWithRelationInput | Prisma.PayslipOrderByWithRelationInput[];
    cursor?: Prisma.PayslipWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayslipCountAggregateInputType;
    _min?: PayslipMinAggregateInputType;
    _max?: PayslipMaxAggregateInputType;
};
export type GetPayslipAggregateType<T extends PayslipAggregateArgs> = {
    [P in keyof T & keyof AggregatePayslip]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayslip[P]> : Prisma.GetScalarType<T[P], AggregatePayslip[P]>;
};
export type PayslipGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayslipWhereInput;
    orderBy?: Prisma.PayslipOrderByWithAggregationInput | Prisma.PayslipOrderByWithAggregationInput[];
    by: Prisma.PayslipScalarFieldEnum[] | Prisma.PayslipScalarFieldEnum;
    having?: Prisma.PayslipScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayslipCountAggregateInputType | true;
    _min?: PayslipMinAggregateInputType;
    _max?: PayslipMaxAggregateInputType;
};
export type PayslipGroupByOutputType = {
    id: string;
    payrollItemId: string;
    payslipNumber: string;
    status: $Enums.PayslipStatus;
    generatedAt: Date;
    publishedAt: Date | null;
    filePath: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: PayslipCountAggregateOutputType | null;
    _min: PayslipMinAggregateOutputType | null;
    _max: PayslipMaxAggregateOutputType | null;
};
export type GetPayslipGroupByPayload<T extends PayslipGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayslipGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayslipGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayslipGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayslipGroupByOutputType[P]>;
}>>;
export type PayslipWhereInput = {
    AND?: Prisma.PayslipWhereInput | Prisma.PayslipWhereInput[];
    OR?: Prisma.PayslipWhereInput[];
    NOT?: Prisma.PayslipWhereInput | Prisma.PayslipWhereInput[];
    id?: Prisma.UuidFilter<"Payslip"> | string;
    payrollItemId?: Prisma.UuidFilter<"Payslip"> | string;
    payslipNumber?: Prisma.StringFilter<"Payslip"> | string;
    status?: Prisma.EnumPayslipStatusFilter<"Payslip"> | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeFilter<"Payslip"> | Date | string;
    publishedAt?: Prisma.DateTimeNullableFilter<"Payslip"> | Date | string | null;
    filePath?: Prisma.StringNullableFilter<"Payslip"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Payslip"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Payslip"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
};
export type PayslipOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    payslipNumber?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    generatedAt?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    filePath?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    payrollItem?: Prisma.PayrollItemOrderByWithRelationInput;
};
export type PayslipWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    payrollItemId?: string;
    payslipNumber?: string;
    AND?: Prisma.PayslipWhereInput | Prisma.PayslipWhereInput[];
    OR?: Prisma.PayslipWhereInput[];
    NOT?: Prisma.PayslipWhereInput | Prisma.PayslipWhereInput[];
    status?: Prisma.EnumPayslipStatusFilter<"Payslip"> | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeFilter<"Payslip"> | Date | string;
    publishedAt?: Prisma.DateTimeNullableFilter<"Payslip"> | Date | string | null;
    filePath?: Prisma.StringNullableFilter<"Payslip"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Payslip"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Payslip"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
}, "id" | "payrollItemId" | "payslipNumber">;
export type PayslipOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    payslipNumber?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    generatedAt?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    filePath?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PayslipCountOrderByAggregateInput;
    _max?: Prisma.PayslipMaxOrderByAggregateInput;
    _min?: Prisma.PayslipMinOrderByAggregateInput;
};
export type PayslipScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayslipScalarWhereWithAggregatesInput | Prisma.PayslipScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayslipScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayslipScalarWhereWithAggregatesInput | Prisma.PayslipScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Payslip"> | string;
    payrollItemId?: Prisma.UuidWithAggregatesFilter<"Payslip"> | string;
    payslipNumber?: Prisma.StringWithAggregatesFilter<"Payslip"> | string;
    status?: Prisma.EnumPayslipStatusWithAggregatesFilter<"Payslip"> | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeWithAggregatesFilter<"Payslip"> | Date | string;
    publishedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Payslip"> | Date | string | null;
    filePath?: Prisma.StringNullableWithAggregatesFilter<"Payslip"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Payslip"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Payslip"> | Date | string;
};
export type PayslipCreateInput = {
    id?: string;
    payslipNumber: string;
    status?: $Enums.PayslipStatus;
    generatedAt?: Date | string;
    publishedAt?: Date | string | null;
    filePath?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutPayslipInput;
};
export type PayslipUncheckedCreateInput = {
    id?: string;
    payrollItemId: string;
    payslipNumber: string;
    status?: $Enums.PayslipStatus;
    generatedAt?: Date | string;
    publishedAt?: Date | string | null;
    filePath?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayslipUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payslipNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPayslipStatusFieldUpdateOperationsInput | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    filePath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutPayslipNestedInput;
};
export type PayslipUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    payslipNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPayslipStatusFieldUpdateOperationsInput | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    filePath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayslipCreateManyInput = {
    id?: string;
    payrollItemId: string;
    payslipNumber: string;
    status?: $Enums.PayslipStatus;
    generatedAt?: Date | string;
    publishedAt?: Date | string | null;
    filePath?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayslipUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payslipNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPayslipStatusFieldUpdateOperationsInput | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    filePath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayslipUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    payslipNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPayslipStatusFieldUpdateOperationsInput | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    filePath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayslipNullableScalarRelationFilter = {
    is?: Prisma.PayslipWhereInput | null;
    isNot?: Prisma.PayslipWhereInput | null;
};
export type PayslipCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    payslipNumber?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    generatedAt?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayslipMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    payslipNumber?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    generatedAt?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayslipMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    payslipNumber?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    generatedAt?: Prisma.SortOrder;
    publishedAt?: Prisma.SortOrder;
    filePath?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayslipCreateNestedOneWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayslipCreateWithoutPayrollItemInput, Prisma.PayslipUncheckedCreateWithoutPayrollItemInput>;
    connectOrCreate?: Prisma.PayslipCreateOrConnectWithoutPayrollItemInput;
    connect?: Prisma.PayslipWhereUniqueInput;
};
export type PayslipUncheckedCreateNestedOneWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayslipCreateWithoutPayrollItemInput, Prisma.PayslipUncheckedCreateWithoutPayrollItemInput>;
    connectOrCreate?: Prisma.PayslipCreateOrConnectWithoutPayrollItemInput;
    connect?: Prisma.PayslipWhereUniqueInput;
};
export type PayslipUpdateOneWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayslipCreateWithoutPayrollItemInput, Prisma.PayslipUncheckedCreateWithoutPayrollItemInput>;
    connectOrCreate?: Prisma.PayslipCreateOrConnectWithoutPayrollItemInput;
    upsert?: Prisma.PayslipUpsertWithoutPayrollItemInput;
    disconnect?: Prisma.PayslipWhereInput | boolean;
    delete?: Prisma.PayslipWhereInput | boolean;
    connect?: Prisma.PayslipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PayslipUpdateToOneWithWhereWithoutPayrollItemInput, Prisma.PayslipUpdateWithoutPayrollItemInput>, Prisma.PayslipUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayslipUncheckedUpdateOneWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayslipCreateWithoutPayrollItemInput, Prisma.PayslipUncheckedCreateWithoutPayrollItemInput>;
    connectOrCreate?: Prisma.PayslipCreateOrConnectWithoutPayrollItemInput;
    upsert?: Prisma.PayslipUpsertWithoutPayrollItemInput;
    disconnect?: Prisma.PayslipWhereInput | boolean;
    delete?: Prisma.PayslipWhereInput | boolean;
    connect?: Prisma.PayslipWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PayslipUpdateToOneWithWhereWithoutPayrollItemInput, Prisma.PayslipUpdateWithoutPayrollItemInput>, Prisma.PayslipUncheckedUpdateWithoutPayrollItemInput>;
};
export type EnumPayslipStatusFieldUpdateOperationsInput = {
    set?: $Enums.PayslipStatus;
};
export type PayslipCreateWithoutPayrollItemInput = {
    id?: string;
    payslipNumber: string;
    status?: $Enums.PayslipStatus;
    generatedAt?: Date | string;
    publishedAt?: Date | string | null;
    filePath?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayslipUncheckedCreateWithoutPayrollItemInput = {
    id?: string;
    payslipNumber: string;
    status?: $Enums.PayslipStatus;
    generatedAt?: Date | string;
    publishedAt?: Date | string | null;
    filePath?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayslipCreateOrConnectWithoutPayrollItemInput = {
    where: Prisma.PayslipWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayslipCreateWithoutPayrollItemInput, Prisma.PayslipUncheckedCreateWithoutPayrollItemInput>;
};
export type PayslipUpsertWithoutPayrollItemInput = {
    update: Prisma.XOR<Prisma.PayslipUpdateWithoutPayrollItemInput, Prisma.PayslipUncheckedUpdateWithoutPayrollItemInput>;
    create: Prisma.XOR<Prisma.PayslipCreateWithoutPayrollItemInput, Prisma.PayslipUncheckedCreateWithoutPayrollItemInput>;
    where?: Prisma.PayslipWhereInput;
};
export type PayslipUpdateToOneWithWhereWithoutPayrollItemInput = {
    where?: Prisma.PayslipWhereInput;
    data: Prisma.XOR<Prisma.PayslipUpdateWithoutPayrollItemInput, Prisma.PayslipUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayslipUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payslipNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPayslipStatusFieldUpdateOperationsInput | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    filePath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayslipUncheckedUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payslipNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumPayslipStatusFieldUpdateOperationsInput | $Enums.PayslipStatus;
    generatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    publishedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    filePath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayslipSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    payslipNumber?: boolean;
    status?: boolean;
    generatedAt?: boolean;
    publishedAt?: boolean;
    filePath?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payslip"]>;
export type PayslipSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    payslipNumber?: boolean;
    status?: boolean;
    generatedAt?: boolean;
    publishedAt?: boolean;
    filePath?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payslip"]>;
export type PayslipSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    payslipNumber?: boolean;
    status?: boolean;
    generatedAt?: boolean;
    publishedAt?: boolean;
    filePath?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payslip"]>;
export type PayslipSelectScalar = {
    id?: boolean;
    payrollItemId?: boolean;
    payslipNumber?: boolean;
    status?: boolean;
    generatedAt?: boolean;
    publishedAt?: boolean;
    filePath?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PayslipOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "payrollItemId" | "payslipNumber" | "status" | "generatedAt" | "publishedAt" | "filePath" | "createdAt" | "updatedAt", ExtArgs["result"]["payslip"]>;
export type PayslipInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type PayslipIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type PayslipIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
};
export type $PayslipPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Payslip";
    objects: {
        payrollItem: Prisma.$PayrollItemPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        payrollItemId: string;
        payslipNumber: string;
        status: $Enums.PayslipStatus;
        generatedAt: Date;
        publishedAt: Date | null;
        filePath: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["payslip"]>;
    composites: {};
};
export type PayslipGetPayload<S extends boolean | null | undefined | PayslipDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayslipPayload, S>;
export type PayslipCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayslipFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayslipCountAggregateInputType | true;
};
export interface PayslipDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Payslip'];
        meta: {
            name: 'Payslip';
        };
    };
    findUnique<T extends PayslipFindUniqueArgs>(args: Prisma.SelectSubset<T, PayslipFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayslipClient<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayslipFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayslipFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayslipClient<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayslipFindFirstArgs>(args?: Prisma.SelectSubset<T, PayslipFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayslipClient<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayslipFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayslipFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayslipClient<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayslipFindManyArgs>(args?: Prisma.SelectSubset<T, PayslipFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayslipCreateArgs>(args: Prisma.SelectSubset<T, PayslipCreateArgs<ExtArgs>>): Prisma.Prisma__PayslipClient<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayslipCreateManyArgs>(args?: Prisma.SelectSubset<T, PayslipCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayslipCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayslipCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayslipDeleteArgs>(args: Prisma.SelectSubset<T, PayslipDeleteArgs<ExtArgs>>): Prisma.Prisma__PayslipClient<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayslipUpdateArgs>(args: Prisma.SelectSubset<T, PayslipUpdateArgs<ExtArgs>>): Prisma.Prisma__PayslipClient<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayslipDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayslipDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayslipUpdateManyArgs>(args: Prisma.SelectSubset<T, PayslipUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayslipUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayslipUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayslipUpsertArgs>(args: Prisma.SelectSubset<T, PayslipUpsertArgs<ExtArgs>>): Prisma.Prisma__PayslipClient<runtime.Types.Result.GetResult<Prisma.$PayslipPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayslipCountArgs>(args?: Prisma.Subset<T, PayslipCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayslipCountAggregateOutputType> : number>;
    aggregate<T extends PayslipAggregateArgs>(args: Prisma.Subset<T, PayslipAggregateArgs>): Prisma.PrismaPromise<GetPayslipAggregateType<T>>;
    groupBy<T extends PayslipGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayslipGroupByArgs['orderBy'];
    } : {
        orderBy?: PayslipGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayslipGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayslipGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayslipFieldRefs;
}
export interface Prisma__PayslipClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    payrollItem<T extends Prisma.PayrollItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollItemDefaultArgs<ExtArgs>>): Prisma.Prisma__PayrollItemClient<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayslipFieldRefs {
    readonly id: Prisma.FieldRef<"Payslip", 'String'>;
    readonly payrollItemId: Prisma.FieldRef<"Payslip", 'String'>;
    readonly payslipNumber: Prisma.FieldRef<"Payslip", 'String'>;
    readonly status: Prisma.FieldRef<"Payslip", 'PayslipStatus'>;
    readonly generatedAt: Prisma.FieldRef<"Payslip", 'DateTime'>;
    readonly publishedAt: Prisma.FieldRef<"Payslip", 'DateTime'>;
    readonly filePath: Prisma.FieldRef<"Payslip", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Payslip", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Payslip", 'DateTime'>;
}
export type PayslipFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    where: Prisma.PayslipWhereUniqueInput;
};
export type PayslipFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    where: Prisma.PayslipWhereUniqueInput;
};
export type PayslipFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    where?: Prisma.PayslipWhereInput;
    orderBy?: Prisma.PayslipOrderByWithRelationInput | Prisma.PayslipOrderByWithRelationInput[];
    cursor?: Prisma.PayslipWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayslipScalarFieldEnum | Prisma.PayslipScalarFieldEnum[];
};
export type PayslipFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    where?: Prisma.PayslipWhereInput;
    orderBy?: Prisma.PayslipOrderByWithRelationInput | Prisma.PayslipOrderByWithRelationInput[];
    cursor?: Prisma.PayslipWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayslipScalarFieldEnum | Prisma.PayslipScalarFieldEnum[];
};
export type PayslipFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    where?: Prisma.PayslipWhereInput;
    orderBy?: Prisma.PayslipOrderByWithRelationInput | Prisma.PayslipOrderByWithRelationInput[];
    cursor?: Prisma.PayslipWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayslipScalarFieldEnum | Prisma.PayslipScalarFieldEnum[];
};
export type PayslipCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayslipCreateInput, Prisma.PayslipUncheckedCreateInput>;
};
export type PayslipCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayslipCreateManyInput | Prisma.PayslipCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayslipCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    data: Prisma.PayslipCreateManyInput | Prisma.PayslipCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PayslipIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PayslipUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayslipUpdateInput, Prisma.PayslipUncheckedUpdateInput>;
    where: Prisma.PayslipWhereUniqueInput;
};
export type PayslipUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayslipUpdateManyMutationInput, Prisma.PayslipUncheckedUpdateManyInput>;
    where?: Prisma.PayslipWhereInput;
    limit?: number;
};
export type PayslipUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayslipUpdateManyMutationInput, Prisma.PayslipUncheckedUpdateManyInput>;
    where?: Prisma.PayslipWhereInput;
    limit?: number;
    include?: Prisma.PayslipIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PayslipUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    where: Prisma.PayslipWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayslipCreateInput, Prisma.PayslipUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayslipUpdateInput, Prisma.PayslipUncheckedUpdateInput>;
};
export type PayslipDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
    where: Prisma.PayslipWhereUniqueInput;
};
export type PayslipDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayslipWhereInput;
    limit?: number;
};
export type PayslipDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayslipSelect<ExtArgs> | null;
    omit?: Prisma.PayslipOmit<ExtArgs> | null;
    include?: Prisma.PayslipInclude<ExtArgs> | null;
};
