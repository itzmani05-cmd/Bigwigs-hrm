import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AssetCategoryModel = runtime.Types.Result.DefaultSelection<Prisma.$AssetCategoryPayload>;
export type AggregateAssetCategory = {
    _count: AssetCategoryCountAggregateOutputType | null;
    _min: AssetCategoryMinAggregateOutputType | null;
    _max: AssetCategoryMaxAggregateOutputType | null;
};
export type AssetCategoryMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetCategoryMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    code: string | null;
    description: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetCategoryCountAggregateOutputType = {
    id: number;
    name: number;
    code: number;
    description: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AssetCategoryMinAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetCategoryMaxAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetCategoryCountAggregateInputType = {
    id?: true;
    name?: true;
    code?: true;
    description?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AssetCategoryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetCategoryWhereInput;
    orderBy?: Prisma.AssetCategoryOrderByWithRelationInput | Prisma.AssetCategoryOrderByWithRelationInput[];
    cursor?: Prisma.AssetCategoryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AssetCategoryCountAggregateInputType;
    _min?: AssetCategoryMinAggregateInputType;
    _max?: AssetCategoryMaxAggregateInputType;
};
export type GetAssetCategoryAggregateType<T extends AssetCategoryAggregateArgs> = {
    [P in keyof T & keyof AggregateAssetCategory]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAssetCategory[P]> : Prisma.GetScalarType<T[P], AggregateAssetCategory[P]>;
};
export type AssetCategoryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetCategoryWhereInput;
    orderBy?: Prisma.AssetCategoryOrderByWithAggregationInput | Prisma.AssetCategoryOrderByWithAggregationInput[];
    by: Prisma.AssetCategoryScalarFieldEnum[] | Prisma.AssetCategoryScalarFieldEnum;
    having?: Prisma.AssetCategoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AssetCategoryCountAggregateInputType | true;
    _min?: AssetCategoryMinAggregateInputType;
    _max?: AssetCategoryMaxAggregateInputType;
};
export type AssetCategoryGroupByOutputType = {
    id: string;
    name: string;
    code: string;
    description: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: AssetCategoryCountAggregateOutputType | null;
    _min: AssetCategoryMinAggregateOutputType | null;
    _max: AssetCategoryMaxAggregateOutputType | null;
};
export type GetAssetCategoryGroupByPayload<T extends AssetCategoryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AssetCategoryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AssetCategoryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AssetCategoryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AssetCategoryGroupByOutputType[P]>;
}>>;
export type AssetCategoryWhereInput = {
    AND?: Prisma.AssetCategoryWhereInput | Prisma.AssetCategoryWhereInput[];
    OR?: Prisma.AssetCategoryWhereInput[];
    NOT?: Prisma.AssetCategoryWhereInput | Prisma.AssetCategoryWhereInput[];
    id?: Prisma.UuidFilter<"AssetCategory"> | string;
    name?: Prisma.StringFilter<"AssetCategory"> | string;
    code?: Prisma.StringFilter<"AssetCategory"> | string;
    description?: Prisma.StringNullableFilter<"AssetCategory"> | string | null;
    isActive?: Prisma.BoolFilter<"AssetCategory"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AssetCategory"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetCategory"> | Date | string;
    assets?: Prisma.AssetListRelationFilter;
    requests?: Prisma.AssetRequestListRelationFilter;
};
export type AssetCategoryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    assets?: Prisma.AssetOrderByRelationAggregateInput;
    requests?: Prisma.AssetRequestOrderByRelationAggregateInput;
};
export type AssetCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: string;
    code?: string;
    AND?: Prisma.AssetCategoryWhereInput | Prisma.AssetCategoryWhereInput[];
    OR?: Prisma.AssetCategoryWhereInput[];
    NOT?: Prisma.AssetCategoryWhereInput | Prisma.AssetCategoryWhereInput[];
    description?: Prisma.StringNullableFilter<"AssetCategory"> | string | null;
    isActive?: Prisma.BoolFilter<"AssetCategory"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AssetCategory"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetCategory"> | Date | string;
    assets?: Prisma.AssetListRelationFilter;
    requests?: Prisma.AssetRequestListRelationFilter;
}, "id" | "name" | "code">;
export type AssetCategoryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AssetCategoryCountOrderByAggregateInput;
    _max?: Prisma.AssetCategoryMaxOrderByAggregateInput;
    _min?: Prisma.AssetCategoryMinOrderByAggregateInput;
};
export type AssetCategoryScalarWhereWithAggregatesInput = {
    AND?: Prisma.AssetCategoryScalarWhereWithAggregatesInput | Prisma.AssetCategoryScalarWhereWithAggregatesInput[];
    OR?: Prisma.AssetCategoryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AssetCategoryScalarWhereWithAggregatesInput | Prisma.AssetCategoryScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AssetCategory"> | string;
    name?: Prisma.StringWithAggregatesFilter<"AssetCategory"> | string;
    code?: Prisma.StringWithAggregatesFilter<"AssetCategory"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"AssetCategory"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"AssetCategory"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AssetCategory"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AssetCategory"> | Date | string;
};
export type AssetCategoryCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetCreateNestedManyWithoutCategoryInput;
    requests?: Prisma.AssetRequestCreateNestedManyWithoutCategoryInput;
};
export type AssetCategoryUncheckedCreateInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetUncheckedCreateNestedManyWithoutCategoryInput;
    requests?: Prisma.AssetRequestUncheckedCreateNestedManyWithoutCategoryInput;
};
export type AssetCategoryUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUpdateManyWithoutCategoryNestedInput;
    requests?: Prisma.AssetRequestUpdateManyWithoutCategoryNestedInput;
};
export type AssetCategoryUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUncheckedUpdateManyWithoutCategoryNestedInput;
    requests?: Prisma.AssetRequestUncheckedUpdateManyWithoutCategoryNestedInput;
};
export type AssetCategoryCreateManyInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetCategoryUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetCategoryUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetCategoryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetCategoryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetCategoryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetCategoryScalarRelationFilter = {
    is?: Prisma.AssetCategoryWhereInput;
    isNot?: Prisma.AssetCategoryWhereInput;
};
export type AssetCategoryNullableScalarRelationFilter = {
    is?: Prisma.AssetCategoryWhereInput | null;
    isNot?: Prisma.AssetCategoryWhereInput | null;
};
export type AssetCategoryCreateNestedOneWithoutAssetsInput = {
    create?: Prisma.XOR<Prisma.AssetCategoryCreateWithoutAssetsInput, Prisma.AssetCategoryUncheckedCreateWithoutAssetsInput>;
    connectOrCreate?: Prisma.AssetCategoryCreateOrConnectWithoutAssetsInput;
    connect?: Prisma.AssetCategoryWhereUniqueInput;
};
export type AssetCategoryUpdateOneRequiredWithoutAssetsNestedInput = {
    create?: Prisma.XOR<Prisma.AssetCategoryCreateWithoutAssetsInput, Prisma.AssetCategoryUncheckedCreateWithoutAssetsInput>;
    connectOrCreate?: Prisma.AssetCategoryCreateOrConnectWithoutAssetsInput;
    upsert?: Prisma.AssetCategoryUpsertWithoutAssetsInput;
    connect?: Prisma.AssetCategoryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetCategoryUpdateToOneWithWhereWithoutAssetsInput, Prisma.AssetCategoryUpdateWithoutAssetsInput>, Prisma.AssetCategoryUncheckedUpdateWithoutAssetsInput>;
};
export type AssetCategoryCreateNestedOneWithoutRequestsInput = {
    create?: Prisma.XOR<Prisma.AssetCategoryCreateWithoutRequestsInput, Prisma.AssetCategoryUncheckedCreateWithoutRequestsInput>;
    connectOrCreate?: Prisma.AssetCategoryCreateOrConnectWithoutRequestsInput;
    connect?: Prisma.AssetCategoryWhereUniqueInput;
};
export type AssetCategoryUpdateOneWithoutRequestsNestedInput = {
    create?: Prisma.XOR<Prisma.AssetCategoryCreateWithoutRequestsInput, Prisma.AssetCategoryUncheckedCreateWithoutRequestsInput>;
    connectOrCreate?: Prisma.AssetCategoryCreateOrConnectWithoutRequestsInput;
    upsert?: Prisma.AssetCategoryUpsertWithoutRequestsInput;
    disconnect?: Prisma.AssetCategoryWhereInput | boolean;
    delete?: Prisma.AssetCategoryWhereInput | boolean;
    connect?: Prisma.AssetCategoryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetCategoryUpdateToOneWithWhereWithoutRequestsInput, Prisma.AssetCategoryUpdateWithoutRequestsInput>, Prisma.AssetCategoryUncheckedUpdateWithoutRequestsInput>;
};
export type AssetCategoryCreateWithoutAssetsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    requests?: Prisma.AssetRequestCreateNestedManyWithoutCategoryInput;
};
export type AssetCategoryUncheckedCreateWithoutAssetsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    requests?: Prisma.AssetRequestUncheckedCreateNestedManyWithoutCategoryInput;
};
export type AssetCategoryCreateOrConnectWithoutAssetsInput = {
    where: Prisma.AssetCategoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetCategoryCreateWithoutAssetsInput, Prisma.AssetCategoryUncheckedCreateWithoutAssetsInput>;
};
export type AssetCategoryUpsertWithoutAssetsInput = {
    update: Prisma.XOR<Prisma.AssetCategoryUpdateWithoutAssetsInput, Prisma.AssetCategoryUncheckedUpdateWithoutAssetsInput>;
    create: Prisma.XOR<Prisma.AssetCategoryCreateWithoutAssetsInput, Prisma.AssetCategoryUncheckedCreateWithoutAssetsInput>;
    where?: Prisma.AssetCategoryWhereInput;
};
export type AssetCategoryUpdateToOneWithWhereWithoutAssetsInput = {
    where?: Prisma.AssetCategoryWhereInput;
    data: Prisma.XOR<Prisma.AssetCategoryUpdateWithoutAssetsInput, Prisma.AssetCategoryUncheckedUpdateWithoutAssetsInput>;
};
export type AssetCategoryUpdateWithoutAssetsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    requests?: Prisma.AssetRequestUpdateManyWithoutCategoryNestedInput;
};
export type AssetCategoryUncheckedUpdateWithoutAssetsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    requests?: Prisma.AssetRequestUncheckedUpdateManyWithoutCategoryNestedInput;
};
export type AssetCategoryCreateWithoutRequestsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetCreateNestedManyWithoutCategoryInput;
};
export type AssetCategoryUncheckedCreateWithoutRequestsInput = {
    id?: string;
    name: string;
    code: string;
    description?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetUncheckedCreateNestedManyWithoutCategoryInput;
};
export type AssetCategoryCreateOrConnectWithoutRequestsInput = {
    where: Prisma.AssetCategoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetCategoryCreateWithoutRequestsInput, Prisma.AssetCategoryUncheckedCreateWithoutRequestsInput>;
};
export type AssetCategoryUpsertWithoutRequestsInput = {
    update: Prisma.XOR<Prisma.AssetCategoryUpdateWithoutRequestsInput, Prisma.AssetCategoryUncheckedUpdateWithoutRequestsInput>;
    create: Prisma.XOR<Prisma.AssetCategoryCreateWithoutRequestsInput, Prisma.AssetCategoryUncheckedCreateWithoutRequestsInput>;
    where?: Prisma.AssetCategoryWhereInput;
};
export type AssetCategoryUpdateToOneWithWhereWithoutRequestsInput = {
    where?: Prisma.AssetCategoryWhereInput;
    data: Prisma.XOR<Prisma.AssetCategoryUpdateWithoutRequestsInput, Prisma.AssetCategoryUncheckedUpdateWithoutRequestsInput>;
};
export type AssetCategoryUpdateWithoutRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUpdateManyWithoutCategoryNestedInput;
};
export type AssetCategoryUncheckedUpdateWithoutRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUncheckedUpdateManyWithoutCategoryNestedInput;
};
export type AssetCategoryCountOutputType = {
    assets: number;
    requests: number;
};
export type AssetCategoryCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assets?: boolean | AssetCategoryCountOutputTypeCountAssetsArgs;
    requests?: boolean | AssetCategoryCountOutputTypeCountRequestsArgs;
};
export type AssetCategoryCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategoryCountOutputTypeSelect<ExtArgs> | null;
};
export type AssetCategoryCountOutputTypeCountAssetsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetWhereInput;
};
export type AssetCategoryCountOutputTypeCountRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetRequestWhereInput;
};
export type AssetCategorySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    assets?: boolean | Prisma.AssetCategory$assetsArgs<ExtArgs>;
    requests?: boolean | Prisma.AssetCategory$requestsArgs<ExtArgs>;
    _count?: boolean | Prisma.AssetCategoryCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["assetCategory"]>;
export type AssetCategorySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["assetCategory"]>;
export type AssetCategorySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["assetCategory"]>;
export type AssetCategorySelectScalar = {
    id?: boolean;
    name?: boolean;
    code?: boolean;
    description?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AssetCategoryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "code" | "description" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["assetCategory"]>;
export type AssetCategoryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assets?: boolean | Prisma.AssetCategory$assetsArgs<ExtArgs>;
    requests?: boolean | Prisma.AssetCategory$requestsArgs<ExtArgs>;
    _count?: boolean | Prisma.AssetCategoryCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AssetCategoryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type AssetCategoryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $AssetCategoryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AssetCategory";
    objects: {
        assets: Prisma.$AssetPayload<ExtArgs>[];
        requests: Prisma.$AssetRequestPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        code: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["assetCategory"]>;
    composites: {};
};
export type AssetCategoryGetPayload<S extends boolean | null | undefined | AssetCategoryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload, S>;
export type AssetCategoryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AssetCategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AssetCategoryCountAggregateInputType | true;
};
export interface AssetCategoryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AssetCategory'];
        meta: {
            name: 'AssetCategory';
        };
    };
    findUnique<T extends AssetCategoryFindUniqueArgs>(args: Prisma.SelectSubset<T, AssetCategoryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AssetCategoryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AssetCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AssetCategoryFindFirstArgs>(args?: Prisma.SelectSubset<T, AssetCategoryFindFirstArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AssetCategoryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AssetCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AssetCategoryFindManyArgs>(args?: Prisma.SelectSubset<T, AssetCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AssetCategoryCreateArgs>(args: Prisma.SelectSubset<T, AssetCategoryCreateArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AssetCategoryCreateManyArgs>(args?: Prisma.SelectSubset<T, AssetCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AssetCategoryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AssetCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AssetCategoryDeleteArgs>(args: Prisma.SelectSubset<T, AssetCategoryDeleteArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AssetCategoryUpdateArgs>(args: Prisma.SelectSubset<T, AssetCategoryUpdateArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AssetCategoryDeleteManyArgs>(args?: Prisma.SelectSubset<T, AssetCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AssetCategoryUpdateManyArgs>(args: Prisma.SelectSubset<T, AssetCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AssetCategoryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AssetCategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AssetCategoryUpsertArgs>(args: Prisma.SelectSubset<T, AssetCategoryUpsertArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AssetCategoryCountArgs>(args?: Prisma.Subset<T, AssetCategoryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AssetCategoryCountAggregateOutputType> : number>;
    aggregate<T extends AssetCategoryAggregateArgs>(args: Prisma.Subset<T, AssetCategoryAggregateArgs>): Prisma.PrismaPromise<GetAssetCategoryAggregateType<T>>;
    groupBy<T extends AssetCategoryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AssetCategoryGroupByArgs['orderBy'];
    } : {
        orderBy?: AssetCategoryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AssetCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssetCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AssetCategoryFieldRefs;
}
export interface Prisma__AssetCategoryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    assets<T extends Prisma.AssetCategory$assetsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetCategory$assetsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    requests<T extends Prisma.AssetCategory$requestsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetCategory$requestsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AssetCategoryFieldRefs {
    readonly id: Prisma.FieldRef<"AssetCategory", 'String'>;
    readonly name: Prisma.FieldRef<"AssetCategory", 'String'>;
    readonly code: Prisma.FieldRef<"AssetCategory", 'String'>;
    readonly description: Prisma.FieldRef<"AssetCategory", 'String'>;
    readonly isActive: Prisma.FieldRef<"AssetCategory", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"AssetCategory", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AssetCategory", 'DateTime'>;
}
export type AssetCategoryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    where: Prisma.AssetCategoryWhereUniqueInput;
};
export type AssetCategoryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    where: Prisma.AssetCategoryWhereUniqueInput;
};
export type AssetCategoryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    where?: Prisma.AssetCategoryWhereInput;
    orderBy?: Prisma.AssetCategoryOrderByWithRelationInput | Prisma.AssetCategoryOrderByWithRelationInput[];
    cursor?: Prisma.AssetCategoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetCategoryScalarFieldEnum | Prisma.AssetCategoryScalarFieldEnum[];
};
export type AssetCategoryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    where?: Prisma.AssetCategoryWhereInput;
    orderBy?: Prisma.AssetCategoryOrderByWithRelationInput | Prisma.AssetCategoryOrderByWithRelationInput[];
    cursor?: Prisma.AssetCategoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetCategoryScalarFieldEnum | Prisma.AssetCategoryScalarFieldEnum[];
};
export type AssetCategoryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    where?: Prisma.AssetCategoryWhereInput;
    orderBy?: Prisma.AssetCategoryOrderByWithRelationInput | Prisma.AssetCategoryOrderByWithRelationInput[];
    cursor?: Prisma.AssetCategoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetCategoryScalarFieldEnum | Prisma.AssetCategoryScalarFieldEnum[];
};
export type AssetCategoryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetCategoryCreateInput, Prisma.AssetCategoryUncheckedCreateInput>;
};
export type AssetCategoryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AssetCategoryCreateManyInput | Prisma.AssetCategoryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetCategoryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    data: Prisma.AssetCategoryCreateManyInput | Prisma.AssetCategoryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetCategoryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetCategoryUpdateInput, Prisma.AssetCategoryUncheckedUpdateInput>;
    where: Prisma.AssetCategoryWhereUniqueInput;
};
export type AssetCategoryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AssetCategoryUpdateManyMutationInput, Prisma.AssetCategoryUncheckedUpdateManyInput>;
    where?: Prisma.AssetCategoryWhereInput;
    limit?: number;
};
export type AssetCategoryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetCategoryUpdateManyMutationInput, Prisma.AssetCategoryUncheckedUpdateManyInput>;
    where?: Prisma.AssetCategoryWhereInput;
    limit?: number;
};
export type AssetCategoryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    where: Prisma.AssetCategoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetCategoryCreateInput, Prisma.AssetCategoryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AssetCategoryUpdateInput, Prisma.AssetCategoryUncheckedUpdateInput>;
};
export type AssetCategoryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    where: Prisma.AssetCategoryWhereUniqueInput;
};
export type AssetCategoryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetCategoryWhereInput;
    limit?: number;
};
export type AssetCategory$assetsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetSelect<ExtArgs> | null;
    omit?: Prisma.AssetOmit<ExtArgs> | null;
    include?: Prisma.AssetInclude<ExtArgs> | null;
    where?: Prisma.AssetWhereInput;
    orderBy?: Prisma.AssetOrderByWithRelationInput | Prisma.AssetOrderByWithRelationInput[];
    cursor?: Prisma.AssetWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetScalarFieldEnum | Prisma.AssetScalarFieldEnum[];
};
export type AssetCategory$requestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
    where?: Prisma.AssetRequestWhereInput;
    orderBy?: Prisma.AssetRequestOrderByWithRelationInput | Prisma.AssetRequestOrderByWithRelationInput[];
    cursor?: Prisma.AssetRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetRequestScalarFieldEnum | Prisma.AssetRequestScalarFieldEnum[];
};
export type AssetCategoryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
};
