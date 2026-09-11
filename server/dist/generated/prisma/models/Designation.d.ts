import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DesignationModel = runtime.Types.Result.DefaultSelection<Prisma.$DesignationPayload>;
export type AggregateDesignation = {
    _count: DesignationCountAggregateOutputType | null;
    _min: DesignationMinAggregateOutputType | null;
    _max: DesignationMaxAggregateOutputType | null;
};
export type DesignationMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type DesignationMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type DesignationCountAggregateOutputType = {
    id: number;
    name: number;
    code: number;
    description: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type DesignationMinAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type DesignationMaxAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type DesignationCountAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type DesignationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DesignationWhereInput;
    orderBy?: Prisma.DesignationOrderByWithRelationInput | Prisma.DesignationOrderByWithRelationInput[];
    cursor?: Prisma.DesignationWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DesignationCountAggregateInputType;
    _min?: DesignationMinAggregateInputType;
    _max?: DesignationMaxAggregateInputType;
};
export type GetDesignationAggregateType<T extends DesignationAggregateArgs> = {
    [P in keyof T & keyof AggregateDesignation]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDesignation[P]> : Prisma.GetScalarType<T[P], AggregateDesignation[P]>;
};
export type DesignationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DesignationWhereInput;
    orderBy?: Prisma.DesignationOrderByWithAggregationInput | Prisma.DesignationOrderByWithAggregationInput[];
    by: Prisma.DesignationScalarFieldEnum[] | Prisma.DesignationScalarFieldEnum;
    having?: Prisma.DesignationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DesignationCountAggregateInputType | true;
    _min?: DesignationMinAggregateInputType;
    _max?: DesignationMaxAggregateInputType;
};
export type DesignationGroupByOutputType = {
    id: string;
    name: string;
    code: string;
    description: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: DesignationCountAggregateOutputType | null;
    _min: DesignationMinAggregateOutputType | null;
    _max: DesignationMaxAggregateOutputType | null;
};
export type GetDesignationGroupByPayload<T extends DesignationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DesignationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DesignationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DesignationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DesignationGroupByOutputType[P]>;
}>>;
export type DesignationWhereInput = {
    AND?: Prisma.DesignationWhereInput | Prisma.DesignationWhereInput[];
    OR?: Prisma.DesignationWhereInput[];
    NOT?: Prisma.DesignationWhereInput | Prisma.DesignationWhereInput[];
    id?: Prisma.UuidFilter<"Designation"> | string;
    name?: Prisma.StringFilter<"Designation"> | string;
    code?: Prisma.StringFilter<"Designation"> | string;
    description?: Prisma.StringNullableFilter<"Designation"> | string | null;
    isActive?: Prisma.BoolFilter<"Designation"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Designation"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Designation"> | Date | string;
    employees?: Prisma.EmployeeListRelationFilter;
};
export type DesignationOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employees?: Prisma.EmployeeOrderByRelationAggregateInput;
};
export type DesignationWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    code?: string;
    AND?: Prisma.DesignationWhereInput | Prisma.DesignationWhereInput[];
    OR?: Prisma.DesignationWhereInput[];
    NOT?: Prisma.DesignationWhereInput | Prisma.DesignationWhereInput[];
    name?: Prisma.StringFilter<"Designation"> | string;
    description?: Prisma.StringNullableFilter<"Designation"> | string | null;
    isActive?: Prisma.BoolFilter<"Designation"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Designation"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Designation"> | Date | string;
    employees?: Prisma.EmployeeListRelationFilter;
}, "id" | "code">;
export type DesignationOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.DesignationCountOrderByAggregateInput;
    _max?: Prisma.DesignationMaxOrderByAggregateInput;
    _min?: Prisma.DesignationMinOrderByAggregateInput;
};
export type DesignationScalarWhereWithAggregatesInput = {
    AND?: Prisma.DesignationScalarWhereWithAggregatesInput | Prisma.DesignationScalarWhereWithAggregatesInput[];
    OR?: Prisma.DesignationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DesignationScalarWhereWithAggregatesInput | Prisma.DesignationScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Designation"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Designation"> | string;
    code?: Prisma.StringWithAggregatesFilter<"Designation"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Designation"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"Designation"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Designation"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Designation"> | Date | string;
};
export type DesignationCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employees?: Prisma.EmployeeCreateNestedManyWithoutDesignationInput;
};
export type DesignationUncheckedCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employees?: Prisma.EmployeeUncheckedCreateNestedManyWithoutDesignationInput;
};
export type DesignationUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employees?: Prisma.EmployeeUpdateManyWithoutDesignationNestedInput;
};
export type DesignationUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employees?: Prisma.EmployeeUncheckedUpdateManyWithoutDesignationNestedInput;
};
export type DesignationCreateManyInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type DesignationUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DesignationUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DesignationCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type DesignationMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type DesignationMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type DesignationNullableScalarRelationFilter = {
    is?: Prisma.DesignationWhereInput | null;
    isNot?: Prisma.DesignationWhereInput | null;
};
export type DesignationCreateNestedOneWithoutEmployeesInput = {
    create?: Prisma.XOR<Prisma.DesignationCreateWithoutEmployeesInput, Prisma.DesignationUncheckedCreateWithoutEmployeesInput>;
    connectOrCreate?: Prisma.DesignationCreateOrConnectWithoutEmployeesInput;
    connect?: Prisma.DesignationWhereUniqueInput;
};
export type DesignationUpdateOneWithoutEmployeesNestedInput = {
    create?: Prisma.XOR<Prisma.DesignationCreateWithoutEmployeesInput, Prisma.DesignationUncheckedCreateWithoutEmployeesInput>;
    connectOrCreate?: Prisma.DesignationCreateOrConnectWithoutEmployeesInput;
    upsert?: Prisma.DesignationUpsertWithoutEmployeesInput;
    disconnect?: Prisma.DesignationWhereInput | boolean;
    delete?: Prisma.DesignationWhereInput | boolean;
    connect?: Prisma.DesignationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DesignationUpdateToOneWithWhereWithoutEmployeesInput, Prisma.DesignationUpdateWithoutEmployeesInput>, Prisma.DesignationUncheckedUpdateWithoutEmployeesInput>;
};
export type DesignationCreateWithoutEmployeesInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type DesignationUncheckedCreateWithoutEmployeesInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type DesignationCreateOrConnectWithoutEmployeesInput = {
    where: Prisma.DesignationWhereUniqueInput;
    create: Prisma.XOR<Prisma.DesignationCreateWithoutEmployeesInput, Prisma.DesignationUncheckedCreateWithoutEmployeesInput>;
};
export type DesignationUpsertWithoutEmployeesInput = {
    update: Prisma.XOR<Prisma.DesignationUpdateWithoutEmployeesInput, Prisma.DesignationUncheckedUpdateWithoutEmployeesInput>;
    create: Prisma.XOR<Prisma.DesignationCreateWithoutEmployeesInput, Prisma.DesignationUncheckedCreateWithoutEmployeesInput>;
    where?: Prisma.DesignationWhereInput;
};
export type DesignationUpdateToOneWithWhereWithoutEmployeesInput = {
    where?: Prisma.DesignationWhereInput;
    data: Prisma.XOR<Prisma.DesignationUpdateWithoutEmployeesInput, Prisma.DesignationUncheckedUpdateWithoutEmployeesInput>;
};
export type DesignationUpdateWithoutEmployeesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DesignationUncheckedUpdateWithoutEmployeesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DesignationCountOutputType = {
    employees: number;
};
export type DesignationCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employees?: boolean | DesignationCountOutputTypeCountEmployeesArgs;
};
export type DesignationCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationCountOutputTypeSelect<ExtArgs> | null;
};
export type DesignationCountOutputTypeCountEmployeesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeWhereInput;
};
export type DesignationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employees?: boolean | Prisma.Designation$employeesArgs<ExtArgs>;
    _count?: boolean | Prisma.DesignationCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["designation"]>;
export type DesignationSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["designation"]>;
export type DesignationSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["designation"]>;
export type DesignationSelectScalar = {
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type DesignationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "code" | "description" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["designation"]>;
export type DesignationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employees?: boolean | Prisma.Designation$employeesArgs<ExtArgs>;
    _count?: boolean | Prisma.DesignationCountOutputTypeDefaultArgs<ExtArgs>;
};
export type DesignationIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type DesignationIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $DesignationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Designation";
    objects: {
        employees: Prisma.$EmployeePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        code: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["designation"]>;
    composites: {};
};
export type DesignationGetPayload<S extends boolean | null | undefined | DesignationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DesignationPayload, S>;
export type DesignationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DesignationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DesignationCountAggregateInputType | true;
};
export interface DesignationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Designation'];
        meta: {
            name: 'Designation';
        };
    };
    findUnique<T extends DesignationFindUniqueArgs>(args: Prisma.SelectSubset<T, DesignationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DesignationClient<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DesignationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DesignationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DesignationClient<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DesignationFindFirstArgs>(args?: Prisma.SelectSubset<T, DesignationFindFirstArgs<ExtArgs>>): Prisma.Prisma__DesignationClient<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DesignationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DesignationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DesignationClient<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DesignationFindManyArgs>(args?: Prisma.SelectSubset<T, DesignationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DesignationCreateArgs>(args: Prisma.SelectSubset<T, DesignationCreateArgs<ExtArgs>>): Prisma.Prisma__DesignationClient<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DesignationCreateManyArgs>(args?: Prisma.SelectSubset<T, DesignationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DesignationCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DesignationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DesignationDeleteArgs>(args: Prisma.SelectSubset<T, DesignationDeleteArgs<ExtArgs>>): Prisma.Prisma__DesignationClient<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DesignationUpdateArgs>(args: Prisma.SelectSubset<T, DesignationUpdateArgs<ExtArgs>>): Prisma.Prisma__DesignationClient<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DesignationDeleteManyArgs>(args?: Prisma.SelectSubset<T, DesignationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DesignationUpdateManyArgs>(args: Prisma.SelectSubset<T, DesignationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DesignationUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DesignationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DesignationUpsertArgs>(args: Prisma.SelectSubset<T, DesignationUpsertArgs<ExtArgs>>): Prisma.Prisma__DesignationClient<runtime.Types.Result.GetResult<Prisma.$DesignationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DesignationCountArgs>(args?: Prisma.Subset<T, DesignationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DesignationCountAggregateOutputType> : number>;
    aggregate<T extends DesignationAggregateArgs>(args: Prisma.Subset<T, DesignationAggregateArgs>): Prisma.PrismaPromise<GetDesignationAggregateType<T>>;
    groupBy<T extends DesignationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DesignationGroupByArgs['orderBy'];
    } : {
        orderBy?: DesignationGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DesignationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDesignationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DesignationFieldRefs;
}
export interface Prisma__DesignationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employees<T extends Prisma.Designation$employeesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Designation$employeesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DesignationFieldRefs {
    readonly id: Prisma.FieldRef<"Designation", 'String'>;
    readonly name: Prisma.FieldRef<"Designation", 'String'>;
    readonly code: Prisma.FieldRef<"Designation", 'String'>;
    readonly description: Prisma.FieldRef<"Designation", 'String'>;
    readonly isActive: Prisma.FieldRef<"Designation", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Designation", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Designation", 'DateTime'>;
}
export type DesignationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    where: Prisma.DesignationWhereUniqueInput;
};
export type DesignationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    where: Prisma.DesignationWhereUniqueInput;
};
export type DesignationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    where?: Prisma.DesignationWhereInput;
    orderBy?: Prisma.DesignationOrderByWithRelationInput | Prisma.DesignationOrderByWithRelationInput[];
    cursor?: Prisma.DesignationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DesignationScalarFieldEnum | Prisma.DesignationScalarFieldEnum[];
};
export type DesignationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    where?: Prisma.DesignationWhereInput;
    orderBy?: Prisma.DesignationOrderByWithRelationInput | Prisma.DesignationOrderByWithRelationInput[];
    cursor?: Prisma.DesignationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DesignationScalarFieldEnum | Prisma.DesignationScalarFieldEnum[];
};
export type DesignationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    where?: Prisma.DesignationWhereInput;
    orderBy?: Prisma.DesignationOrderByWithRelationInput | Prisma.DesignationOrderByWithRelationInput[];
    cursor?: Prisma.DesignationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DesignationScalarFieldEnum | Prisma.DesignationScalarFieldEnum[];
};
export type DesignationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DesignationCreateInput, Prisma.DesignationUncheckedCreateInput>;
};
export type DesignationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DesignationCreateManyInput | Prisma.DesignationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DesignationCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    data: Prisma.DesignationCreateManyInput | Prisma.DesignationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DesignationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DesignationUpdateInput, Prisma.DesignationUncheckedUpdateInput>;
    where: Prisma.DesignationWhereUniqueInput;
};
export type DesignationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DesignationUpdateManyMutationInput, Prisma.DesignationUncheckedUpdateManyInput>;
    where?: Prisma.DesignationWhereInput;
    limit?: number;
};
export type DesignationUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DesignationUpdateManyMutationInput, Prisma.DesignationUncheckedUpdateManyInput>;
    where?: Prisma.DesignationWhereInput;
    limit?: number;
};
export type DesignationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    where: Prisma.DesignationWhereUniqueInput;
    create: Prisma.XOR<Prisma.DesignationCreateInput, Prisma.DesignationUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DesignationUpdateInput, Prisma.DesignationUncheckedUpdateInput>;
};
export type DesignationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
    where: Prisma.DesignationWhereUniqueInput;
};
export type DesignationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DesignationWhereInput;
    limit?: number;
};
export type Designation$employeesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeOmit<ExtArgs> | null;
    include?: Prisma.EmployeeInclude<ExtArgs> | null;
    where?: Prisma.EmployeeWhereInput;
    orderBy?: Prisma.EmployeeOrderByWithRelationInput | Prisma.EmployeeOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeScalarFieldEnum | Prisma.EmployeeScalarFieldEnum[];
};
export type DesignationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DesignationSelect<ExtArgs> | null;
    omit?: Prisma.DesignationOmit<ExtArgs> | null;
    include?: Prisma.DesignationInclude<ExtArgs> | null;
};
