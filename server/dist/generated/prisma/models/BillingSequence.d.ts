import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BillingSequenceModel = runtime.Types.Result.DefaultSelection<Prisma.$BillingSequencePayload>;
export type AggregateBillingSequence = {
    _count: BillingSequenceCountAggregateOutputType | null;
    _avg: BillingSequenceAvgAggregateOutputType | null;
    _sum: BillingSequenceSumAggregateOutputType | null;
    _min: BillingSequenceMinAggregateOutputType | null;
    _max: BillingSequenceMaxAggregateOutputType | null;
};
export type BillingSequenceAvgAggregateOutputType = {
    lastValue: number | null;
};
export type BillingSequenceSumAggregateOutputType = {
    lastValue: number | null;
};
export type BillingSequenceMinAggregateOutputType = {
    key: string | null;
    lastValue: number | null;
    updatedAt: Date | null;
};
export type BillingSequenceMaxAggregateOutputType = {
    key: string | null;
    lastValue: number | null;
    updatedAt: Date | null;
};
export type BillingSequenceCountAggregateOutputType = {
    key: number;
    lastValue: number;
    updatedAt: number;
    _all: number;
};
export type BillingSequenceAvgAggregateInputType = {
    lastValue?: true;
};
export type BillingSequenceSumAggregateInputType = {
    lastValue?: true;
};
export type BillingSequenceMinAggregateInputType = {
    key?: true;
    lastValue?: true;
    updatedAt?: true;
};
export type BillingSequenceMaxAggregateInputType = {
    key?: true;
    lastValue?: true;
    updatedAt?: true;
};
export type BillingSequenceCountAggregateInputType = {
    key?: true;
    lastValue?: true;
    updatedAt?: true;
    _all?: true;
};
export type BillingSequenceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingSequenceWhereInput;
    orderBy?: Prisma.BillingSequenceOrderByWithRelationInput | Prisma.BillingSequenceOrderByWithRelationInput[];
    cursor?: Prisma.BillingSequenceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BillingSequenceCountAggregateInputType;
    _avg?: BillingSequenceAvgAggregateInputType;
    _sum?: BillingSequenceSumAggregateInputType;
    _min?: BillingSequenceMinAggregateInputType;
    _max?: BillingSequenceMaxAggregateInputType;
};
export type GetBillingSequenceAggregateType<T extends BillingSequenceAggregateArgs> = {
    [P in keyof T & keyof AggregateBillingSequence]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBillingSequence[P]> : Prisma.GetScalarType<T[P], AggregateBillingSequence[P]>;
};
export type BillingSequenceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingSequenceWhereInput;
    orderBy?: Prisma.BillingSequenceOrderByWithAggregationInput | Prisma.BillingSequenceOrderByWithAggregationInput[];
    by: Prisma.BillingSequenceScalarFieldEnum[] | Prisma.BillingSequenceScalarFieldEnum;
    having?: Prisma.BillingSequenceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BillingSequenceCountAggregateInputType | true;
    _avg?: BillingSequenceAvgAggregateInputType;
    _sum?: BillingSequenceSumAggregateInputType;
    _min?: BillingSequenceMinAggregateInputType;
    _max?: BillingSequenceMaxAggregateInputType;
};
export type BillingSequenceGroupByOutputType = {
    key: string;
    lastValue: number;
    updatedAt: Date;
    _count: BillingSequenceCountAggregateOutputType | null;
    _avg: BillingSequenceAvgAggregateOutputType | null;
    _sum: BillingSequenceSumAggregateOutputType | null;
    _min: BillingSequenceMinAggregateOutputType | null;
    _max: BillingSequenceMaxAggregateOutputType | null;
};
export type GetBillingSequenceGroupByPayload<T extends BillingSequenceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BillingSequenceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BillingSequenceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BillingSequenceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BillingSequenceGroupByOutputType[P]>;
}>>;
export type BillingSequenceWhereInput = {
    AND?: Prisma.BillingSequenceWhereInput | Prisma.BillingSequenceWhereInput[];
    OR?: Prisma.BillingSequenceWhereInput[];
    NOT?: Prisma.BillingSequenceWhereInput | Prisma.BillingSequenceWhereInput[];
    key?: Prisma.StringFilter<"BillingSequence"> | string;
    lastValue?: Prisma.IntFilter<"BillingSequence"> | number;
    updatedAt?: Prisma.DateTimeFilter<"BillingSequence"> | Date | string;
};
export type BillingSequenceOrderByWithRelationInput = {
    key?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BillingSequenceWhereUniqueInput = Prisma.AtLeast<{
    key?: string;
    AND?: Prisma.BillingSequenceWhereInput | Prisma.BillingSequenceWhereInput[];
    OR?: Prisma.BillingSequenceWhereInput[];
    NOT?: Prisma.BillingSequenceWhereInput | Prisma.BillingSequenceWhereInput[];
    lastValue?: Prisma.IntFilter<"BillingSequence"> | number;
    updatedAt?: Prisma.DateTimeFilter<"BillingSequence"> | Date | string;
}, "key">;
export type BillingSequenceOrderByWithAggregationInput = {
    key?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.BillingSequenceCountOrderByAggregateInput;
    _avg?: Prisma.BillingSequenceAvgOrderByAggregateInput;
    _max?: Prisma.BillingSequenceMaxOrderByAggregateInput;
    _min?: Prisma.BillingSequenceMinOrderByAggregateInput;
    _sum?: Prisma.BillingSequenceSumOrderByAggregateInput;
};
export type BillingSequenceScalarWhereWithAggregatesInput = {
    AND?: Prisma.BillingSequenceScalarWhereWithAggregatesInput | Prisma.BillingSequenceScalarWhereWithAggregatesInput[];
    OR?: Prisma.BillingSequenceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BillingSequenceScalarWhereWithAggregatesInput | Prisma.BillingSequenceScalarWhereWithAggregatesInput[];
    key?: Prisma.StringWithAggregatesFilter<"BillingSequence"> | string;
    lastValue?: Prisma.IntWithAggregatesFilter<"BillingSequence"> | number;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"BillingSequence"> | Date | string;
};
export type BillingSequenceCreateInput = {
    key: string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type BillingSequenceUncheckedCreateInput = {
    key: string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type BillingSequenceUpdateInput = {
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingSequenceUncheckedUpdateInput = {
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingSequenceCreateManyInput = {
    key: string;
    lastValue?: number;
    updatedAt?: Date | string;
};
export type BillingSequenceUpdateManyMutationInput = {
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingSequenceUncheckedUpdateManyInput = {
    key?: Prisma.StringFieldUpdateOperationsInput | string;
    lastValue?: Prisma.IntFieldUpdateOperationsInput | number;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BillingSequenceCountOrderByAggregateInput = {
    key?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BillingSequenceAvgOrderByAggregateInput = {
    lastValue?: Prisma.SortOrder;
};
export type BillingSequenceMaxOrderByAggregateInput = {
    key?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BillingSequenceMinOrderByAggregateInput = {
    key?: Prisma.SortOrder;
    lastValue?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BillingSequenceSumOrderByAggregateInput = {
    lastValue?: Prisma.SortOrder;
};
export type BillingSequenceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    key?: boolean;
    lastValue?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["billingSequence"]>;
export type BillingSequenceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    key?: boolean;
    lastValue?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["billingSequence"]>;
export type BillingSequenceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    key?: boolean;
    lastValue?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["billingSequence"]>;
export type BillingSequenceSelectScalar = {
    key?: boolean;
    lastValue?: boolean;
    updatedAt?: boolean;
};
export type BillingSequenceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"key" | "lastValue" | "updatedAt", ExtArgs["result"]["billingSequence"]>;
export type $BillingSequencePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "BillingSequence";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        key: string;
        lastValue: number;
        updatedAt: Date;
    }, ExtArgs["result"]["billingSequence"]>;
    composites: {};
};
export type BillingSequenceGetPayload<S extends boolean | null | undefined | BillingSequenceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload, S>;
export type BillingSequenceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BillingSequenceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BillingSequenceCountAggregateInputType | true;
};
export interface BillingSequenceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['BillingSequence'];
        meta: {
            name: 'BillingSequence';
        };
    };
    findUnique<T extends BillingSequenceFindUniqueArgs>(args: Prisma.SelectSubset<T, BillingSequenceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BillingSequenceClient<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BillingSequenceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BillingSequenceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BillingSequenceClient<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BillingSequenceFindFirstArgs>(args?: Prisma.SelectSubset<T, BillingSequenceFindFirstArgs<ExtArgs>>): Prisma.Prisma__BillingSequenceClient<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BillingSequenceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BillingSequenceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BillingSequenceClient<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BillingSequenceFindManyArgs>(args?: Prisma.SelectSubset<T, BillingSequenceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BillingSequenceCreateArgs>(args: Prisma.SelectSubset<T, BillingSequenceCreateArgs<ExtArgs>>): Prisma.Prisma__BillingSequenceClient<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BillingSequenceCreateManyArgs>(args?: Prisma.SelectSubset<T, BillingSequenceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BillingSequenceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BillingSequenceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BillingSequenceDeleteArgs>(args: Prisma.SelectSubset<T, BillingSequenceDeleteArgs<ExtArgs>>): Prisma.Prisma__BillingSequenceClient<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BillingSequenceUpdateArgs>(args: Prisma.SelectSubset<T, BillingSequenceUpdateArgs<ExtArgs>>): Prisma.Prisma__BillingSequenceClient<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BillingSequenceDeleteManyArgs>(args?: Prisma.SelectSubset<T, BillingSequenceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BillingSequenceUpdateManyArgs>(args: Prisma.SelectSubset<T, BillingSequenceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BillingSequenceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BillingSequenceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BillingSequenceUpsertArgs>(args: Prisma.SelectSubset<T, BillingSequenceUpsertArgs<ExtArgs>>): Prisma.Prisma__BillingSequenceClient<runtime.Types.Result.GetResult<Prisma.$BillingSequencePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BillingSequenceCountArgs>(args?: Prisma.Subset<T, BillingSequenceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BillingSequenceCountAggregateOutputType> : number>;
    aggregate<T extends BillingSequenceAggregateArgs>(args: Prisma.Subset<T, BillingSequenceAggregateArgs>): Prisma.PrismaPromise<GetBillingSequenceAggregateType<T>>;
    groupBy<T extends BillingSequenceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BillingSequenceGroupByArgs['orderBy'];
    } : {
        orderBy?: BillingSequenceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BillingSequenceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBillingSequenceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BillingSequenceFieldRefs;
}
export interface Prisma__BillingSequenceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BillingSequenceFieldRefs {
    readonly key: Prisma.FieldRef<"BillingSequence", 'String'>;
    readonly lastValue: Prisma.FieldRef<"BillingSequence", 'Int'>;
    readonly updatedAt: Prisma.FieldRef<"BillingSequence", 'DateTime'>;
}
export type BillingSequenceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    where: Prisma.BillingSequenceWhereUniqueInput;
};
export type BillingSequenceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    where: Prisma.BillingSequenceWhereUniqueInput;
};
export type BillingSequenceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    where?: Prisma.BillingSequenceWhereInput;
    orderBy?: Prisma.BillingSequenceOrderByWithRelationInput | Prisma.BillingSequenceOrderByWithRelationInput[];
    cursor?: Prisma.BillingSequenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BillingSequenceScalarFieldEnum | Prisma.BillingSequenceScalarFieldEnum[];
};
export type BillingSequenceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    where?: Prisma.BillingSequenceWhereInput;
    orderBy?: Prisma.BillingSequenceOrderByWithRelationInput | Prisma.BillingSequenceOrderByWithRelationInput[];
    cursor?: Prisma.BillingSequenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BillingSequenceScalarFieldEnum | Prisma.BillingSequenceScalarFieldEnum[];
};
export type BillingSequenceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    where?: Prisma.BillingSequenceWhereInput;
    orderBy?: Prisma.BillingSequenceOrderByWithRelationInput | Prisma.BillingSequenceOrderByWithRelationInput[];
    cursor?: Prisma.BillingSequenceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BillingSequenceScalarFieldEnum | Prisma.BillingSequenceScalarFieldEnum[];
};
export type BillingSequenceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingSequenceCreateInput, Prisma.BillingSequenceUncheckedCreateInput>;
};
export type BillingSequenceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BillingSequenceCreateManyInput | Prisma.BillingSequenceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BillingSequenceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    data: Prisma.BillingSequenceCreateManyInput | Prisma.BillingSequenceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BillingSequenceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingSequenceUpdateInput, Prisma.BillingSequenceUncheckedUpdateInput>;
    where: Prisma.BillingSequenceWhereUniqueInput;
};
export type BillingSequenceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BillingSequenceUpdateManyMutationInput, Prisma.BillingSequenceUncheckedUpdateManyInput>;
    where?: Prisma.BillingSequenceWhereInput;
    limit?: number;
};
export type BillingSequenceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BillingSequenceUpdateManyMutationInput, Prisma.BillingSequenceUncheckedUpdateManyInput>;
    where?: Prisma.BillingSequenceWhereInput;
    limit?: number;
};
export type BillingSequenceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    where: Prisma.BillingSequenceWhereUniqueInput;
    create: Prisma.XOR<Prisma.BillingSequenceCreateInput, Prisma.BillingSequenceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BillingSequenceUpdateInput, Prisma.BillingSequenceUncheckedUpdateInput>;
};
export type BillingSequenceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
    where: Prisma.BillingSequenceWhereUniqueInput;
};
export type BillingSequenceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BillingSequenceWhereInput;
    limit?: number;
};
export type BillingSequenceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BillingSequenceSelect<ExtArgs> | null;
    omit?: Prisma.BillingSequenceOmit<ExtArgs> | null;
};
