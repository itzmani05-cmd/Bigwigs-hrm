import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ClientIndustryModel = runtime.Types.Result.DefaultSelection<Prisma.$ClientIndustryPayload>;
export type AggregateClientIndustry = {
    _count: ClientIndustryCountAggregateOutputType | null;
    _min: ClientIndustryMinAggregateOutputType | null;
    _max: ClientIndustryMaxAggregateOutputType | null;
};
export type ClientIndustryMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    label: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ClientIndustryMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    label: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ClientIndustryCountAggregateOutputType = {
    id: number;
    name: number;
    label: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ClientIndustryMinAggregateInputType = {
    id?: true;
    name?: true;
    label?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ClientIndustryMaxAggregateInputType = {
    id?: true;
    name?: true;
    label?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ClientIndustryCountAggregateInputType = {
    id?: true;
    name?: true;
    label?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ClientIndustryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ClientIndustryWhereInput;
    orderBy?: Prisma.ClientIndustryOrderByWithRelationInput | Prisma.ClientIndustryOrderByWithRelationInput[];
    cursor?: Prisma.ClientIndustryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ClientIndustryCountAggregateInputType;
    _min?: ClientIndustryMinAggregateInputType;
    _max?: ClientIndustryMaxAggregateInputType;
};
export type GetClientIndustryAggregateType<T extends ClientIndustryAggregateArgs> = {
    [P in keyof T & keyof AggregateClientIndustry]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateClientIndustry[P]> : Prisma.GetScalarType<T[P], AggregateClientIndustry[P]>;
};
export type ClientIndustryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ClientIndustryWhereInput;
    orderBy?: Prisma.ClientIndustryOrderByWithAggregationInput | Prisma.ClientIndustryOrderByWithAggregationInput[];
    by: Prisma.ClientIndustryScalarFieldEnum[] | Prisma.ClientIndustryScalarFieldEnum;
    having?: Prisma.ClientIndustryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ClientIndustryCountAggregateInputType | true;
    _min?: ClientIndustryMinAggregateInputType;
    _max?: ClientIndustryMaxAggregateInputType;
};
export type ClientIndustryGroupByOutputType = {
    id: string;
    name: string;
    label: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: ClientIndustryCountAggregateOutputType | null;
    _min: ClientIndustryMinAggregateOutputType | null;
    _max: ClientIndustryMaxAggregateOutputType | null;
};
export type GetClientIndustryGroupByPayload<T extends ClientIndustryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ClientIndustryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ClientIndustryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ClientIndustryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ClientIndustryGroupByOutputType[P]>;
}>>;
export type ClientIndustryWhereInput = {
    AND?: Prisma.ClientIndustryWhereInput | Prisma.ClientIndustryWhereInput[];
    OR?: Prisma.ClientIndustryWhereInput[];
    NOT?: Prisma.ClientIndustryWhereInput | Prisma.ClientIndustryWhereInput[];
    id?: Prisma.UuidFilter<"ClientIndustry"> | string;
    name?: Prisma.StringFilter<"ClientIndustry"> | string;
    label?: Prisma.StringFilter<"ClientIndustry"> | string;
    isActive?: Prisma.BoolFilter<"ClientIndustry"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"ClientIndustry"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ClientIndustry"> | Date | string;
    clients?: Prisma.ClientListRelationFilter;
};
export type ClientIndustryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    clients?: Prisma.ClientOrderByRelationAggregateInput;
};
export type ClientIndustryWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: string;
    AND?: Prisma.ClientIndustryWhereInput | Prisma.ClientIndustryWhereInput[];
    OR?: Prisma.ClientIndustryWhereInput[];
    NOT?: Prisma.ClientIndustryWhereInput | Prisma.ClientIndustryWhereInput[];
    label?: Prisma.StringFilter<"ClientIndustry"> | string;
    isActive?: Prisma.BoolFilter<"ClientIndustry"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"ClientIndustry"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ClientIndustry"> | Date | string;
    clients?: Prisma.ClientListRelationFilter;
}, "id" | "name">;
export type ClientIndustryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ClientIndustryCountOrderByAggregateInput;
    _max?: Prisma.ClientIndustryMaxOrderByAggregateInput;
    _min?: Prisma.ClientIndustryMinOrderByAggregateInput;
};
export type ClientIndustryScalarWhereWithAggregatesInput = {
    AND?: Prisma.ClientIndustryScalarWhereWithAggregatesInput | Prisma.ClientIndustryScalarWhereWithAggregatesInput[];
    OR?: Prisma.ClientIndustryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ClientIndustryScalarWhereWithAggregatesInput | Prisma.ClientIndustryScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ClientIndustry"> | string;
    name?: Prisma.StringWithAggregatesFilter<"ClientIndustry"> | string;
    label?: Prisma.StringWithAggregatesFilter<"ClientIndustry"> | string;
    isActive?: Prisma.BoolWithAggregatesFilter<"ClientIndustry"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ClientIndustry"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ClientIndustry"> | Date | string;
};
export type ClientIndustryCreateInput = {
    id?: string;
    name: string;
    label: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clients?: Prisma.ClientCreateNestedManyWithoutIndustryInput;
};
export type ClientIndustryUncheckedCreateInput = {
    id?: string;
    name: string;
    label: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    clients?: Prisma.ClientUncheckedCreateNestedManyWithoutIndustryInput;
};
export type ClientIndustryUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clients?: Prisma.ClientUpdateManyWithoutIndustryNestedInput;
};
export type ClientIndustryUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    clients?: Prisma.ClientUncheckedUpdateManyWithoutIndustryNestedInput;
};
export type ClientIndustryCreateManyInput = {
    id?: string;
    name: string;
    label: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ClientIndustryUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ClientIndustryUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ClientIndustryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ClientIndustryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ClientIndustryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ClientIndustryNullableScalarRelationFilter = {
    is?: Prisma.ClientIndustryWhereInput | null;
    isNot?: Prisma.ClientIndustryWhereInput | null;
};
export type ClientIndustryCreateNestedOneWithoutClientsInput = {
    create?: Prisma.XOR<Prisma.ClientIndustryCreateWithoutClientsInput, Prisma.ClientIndustryUncheckedCreateWithoutClientsInput>;
    connectOrCreate?: Prisma.ClientIndustryCreateOrConnectWithoutClientsInput;
    connect?: Prisma.ClientIndustryWhereUniqueInput;
};
export type ClientIndustryUpdateOneWithoutClientsNestedInput = {
    create?: Prisma.XOR<Prisma.ClientIndustryCreateWithoutClientsInput, Prisma.ClientIndustryUncheckedCreateWithoutClientsInput>;
    connectOrCreate?: Prisma.ClientIndustryCreateOrConnectWithoutClientsInput;
    upsert?: Prisma.ClientIndustryUpsertWithoutClientsInput;
    disconnect?: Prisma.ClientIndustryWhereInput | boolean;
    delete?: Prisma.ClientIndustryWhereInput | boolean;
    connect?: Prisma.ClientIndustryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ClientIndustryUpdateToOneWithWhereWithoutClientsInput, Prisma.ClientIndustryUpdateWithoutClientsInput>, Prisma.ClientIndustryUncheckedUpdateWithoutClientsInput>;
};
export type ClientIndustryCreateWithoutClientsInput = {
    id?: string;
    name: string;
    label: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ClientIndustryUncheckedCreateWithoutClientsInput = {
    id?: string;
    name: string;
    label: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ClientIndustryCreateOrConnectWithoutClientsInput = {
    where: Prisma.ClientIndustryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ClientIndustryCreateWithoutClientsInput, Prisma.ClientIndustryUncheckedCreateWithoutClientsInput>;
};
export type ClientIndustryUpsertWithoutClientsInput = {
    update: Prisma.XOR<Prisma.ClientIndustryUpdateWithoutClientsInput, Prisma.ClientIndustryUncheckedUpdateWithoutClientsInput>;
    create: Prisma.XOR<Prisma.ClientIndustryCreateWithoutClientsInput, Prisma.ClientIndustryUncheckedCreateWithoutClientsInput>;
    where?: Prisma.ClientIndustryWhereInput;
};
export type ClientIndustryUpdateToOneWithWhereWithoutClientsInput = {
    where?: Prisma.ClientIndustryWhereInput;
    data: Prisma.XOR<Prisma.ClientIndustryUpdateWithoutClientsInput, Prisma.ClientIndustryUncheckedUpdateWithoutClientsInput>;
};
export type ClientIndustryUpdateWithoutClientsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ClientIndustryUncheckedUpdateWithoutClientsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ClientIndustryCountOutputType = {
    clients: number;
};
export type ClientIndustryCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clients?: boolean | ClientIndustryCountOutputTypeCountClientsArgs;
};
export type ClientIndustryCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustryCountOutputTypeSelect<ExtArgs> | null;
};
export type ClientIndustryCountOutputTypeCountClientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ClientWhereInput;
};
export type ClientIndustrySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    label?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    clients?: boolean | Prisma.ClientIndustry$clientsArgs<ExtArgs>;
    _count?: boolean | Prisma.ClientIndustryCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["clientIndustry"]>;
export type ClientIndustrySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    label?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["clientIndustry"]>;
export type ClientIndustrySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    label?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["clientIndustry"]>;
export type ClientIndustrySelectScalar = {
    id?: boolean;
    name?: boolean;
    label?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ClientIndustryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "label" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["clientIndustry"]>;
export type ClientIndustryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clients?: boolean | Prisma.ClientIndustry$clientsArgs<ExtArgs>;
    _count?: boolean | Prisma.ClientIndustryCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ClientIndustryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type ClientIndustryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $ClientIndustryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ClientIndustry";
    objects: {
        clients: Prisma.$ClientPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        label: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["clientIndustry"]>;
    composites: {};
};
export type ClientIndustryGetPayload<S extends boolean | null | undefined | ClientIndustryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload, S>;
export type ClientIndustryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ClientIndustryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ClientIndustryCountAggregateInputType | true;
};
export interface ClientIndustryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ClientIndustry'];
        meta: {
            name: 'ClientIndustry';
        };
    };
    findUnique<T extends ClientIndustryFindUniqueArgs>(args: Prisma.SelectSubset<T, ClientIndustryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ClientIndustryClient<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ClientIndustryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ClientIndustryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ClientIndustryClient<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ClientIndustryFindFirstArgs>(args?: Prisma.SelectSubset<T, ClientIndustryFindFirstArgs<ExtArgs>>): Prisma.Prisma__ClientIndustryClient<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ClientIndustryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ClientIndustryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ClientIndustryClient<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ClientIndustryFindManyArgs>(args?: Prisma.SelectSubset<T, ClientIndustryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ClientIndustryCreateArgs>(args: Prisma.SelectSubset<T, ClientIndustryCreateArgs<ExtArgs>>): Prisma.Prisma__ClientIndustryClient<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ClientIndustryCreateManyArgs>(args?: Prisma.SelectSubset<T, ClientIndustryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ClientIndustryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ClientIndustryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ClientIndustryDeleteArgs>(args: Prisma.SelectSubset<T, ClientIndustryDeleteArgs<ExtArgs>>): Prisma.Prisma__ClientIndustryClient<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ClientIndustryUpdateArgs>(args: Prisma.SelectSubset<T, ClientIndustryUpdateArgs<ExtArgs>>): Prisma.Prisma__ClientIndustryClient<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ClientIndustryDeleteManyArgs>(args?: Prisma.SelectSubset<T, ClientIndustryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ClientIndustryUpdateManyArgs>(args: Prisma.SelectSubset<T, ClientIndustryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ClientIndustryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ClientIndustryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ClientIndustryUpsertArgs>(args: Prisma.SelectSubset<T, ClientIndustryUpsertArgs<ExtArgs>>): Prisma.Prisma__ClientIndustryClient<runtime.Types.Result.GetResult<Prisma.$ClientIndustryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ClientIndustryCountArgs>(args?: Prisma.Subset<T, ClientIndustryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ClientIndustryCountAggregateOutputType> : number>;
    aggregate<T extends ClientIndustryAggregateArgs>(args: Prisma.Subset<T, ClientIndustryAggregateArgs>): Prisma.PrismaPromise<GetClientIndustryAggregateType<T>>;
    groupBy<T extends ClientIndustryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ClientIndustryGroupByArgs['orderBy'];
    } : {
        orderBy?: ClientIndustryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ClientIndustryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClientIndustryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ClientIndustryFieldRefs;
}
export interface Prisma__ClientIndustryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    clients<T extends Prisma.ClientIndustry$clientsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ClientIndustry$clientsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ClientPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ClientIndustryFieldRefs {
    readonly id: Prisma.FieldRef<"ClientIndustry", 'String'>;
    readonly name: Prisma.FieldRef<"ClientIndustry", 'String'>;
    readonly label: Prisma.FieldRef<"ClientIndustry", 'String'>;
    readonly isActive: Prisma.FieldRef<"ClientIndustry", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"ClientIndustry", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ClientIndustry", 'DateTime'>;
}
export type ClientIndustryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    where: Prisma.ClientIndustryWhereUniqueInput;
};
export type ClientIndustryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    where: Prisma.ClientIndustryWhereUniqueInput;
};
export type ClientIndustryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    where?: Prisma.ClientIndustryWhereInput;
    orderBy?: Prisma.ClientIndustryOrderByWithRelationInput | Prisma.ClientIndustryOrderByWithRelationInput[];
    cursor?: Prisma.ClientIndustryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClientIndustryScalarFieldEnum | Prisma.ClientIndustryScalarFieldEnum[];
};
export type ClientIndustryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    where?: Prisma.ClientIndustryWhereInput;
    orderBy?: Prisma.ClientIndustryOrderByWithRelationInput | Prisma.ClientIndustryOrderByWithRelationInput[];
    cursor?: Prisma.ClientIndustryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClientIndustryScalarFieldEnum | Prisma.ClientIndustryScalarFieldEnum[];
};
export type ClientIndustryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    where?: Prisma.ClientIndustryWhereInput;
    orderBy?: Prisma.ClientIndustryOrderByWithRelationInput | Prisma.ClientIndustryOrderByWithRelationInput[];
    cursor?: Prisma.ClientIndustryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClientIndustryScalarFieldEnum | Prisma.ClientIndustryScalarFieldEnum[];
};
export type ClientIndustryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ClientIndustryCreateInput, Prisma.ClientIndustryUncheckedCreateInput>;
};
export type ClientIndustryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ClientIndustryCreateManyInput | Prisma.ClientIndustryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ClientIndustryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    data: Prisma.ClientIndustryCreateManyInput | Prisma.ClientIndustryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ClientIndustryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ClientIndustryUpdateInput, Prisma.ClientIndustryUncheckedUpdateInput>;
    where: Prisma.ClientIndustryWhereUniqueInput;
};
export type ClientIndustryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ClientIndustryUpdateManyMutationInput, Prisma.ClientIndustryUncheckedUpdateManyInput>;
    where?: Prisma.ClientIndustryWhereInput;
    limit?: number;
};
export type ClientIndustryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ClientIndustryUpdateManyMutationInput, Prisma.ClientIndustryUncheckedUpdateManyInput>;
    where?: Prisma.ClientIndustryWhereInput;
    limit?: number;
};
export type ClientIndustryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    where: Prisma.ClientIndustryWhereUniqueInput;
    create: Prisma.XOR<Prisma.ClientIndustryCreateInput, Prisma.ClientIndustryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ClientIndustryUpdateInput, Prisma.ClientIndustryUncheckedUpdateInput>;
};
export type ClientIndustryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
    where: Prisma.ClientIndustryWhereUniqueInput;
};
export type ClientIndustryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ClientIndustryWhereInput;
    limit?: number;
};
export type ClientIndustry$clientsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientSelect<ExtArgs> | null;
    omit?: Prisma.ClientOmit<ExtArgs> | null;
    include?: Prisma.ClientInclude<ExtArgs> | null;
    where?: Prisma.ClientWhereInput;
    orderBy?: Prisma.ClientOrderByWithRelationInput | Prisma.ClientOrderByWithRelationInput[];
    cursor?: Prisma.ClientWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClientScalarFieldEnum | Prisma.ClientScalarFieldEnum[];
};
export type ClientIndustryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClientIndustrySelect<ExtArgs> | null;
    omit?: Prisma.ClientIndustryOmit<ExtArgs> | null;
    include?: Prisma.ClientIndustryInclude<ExtArgs> | null;
};
