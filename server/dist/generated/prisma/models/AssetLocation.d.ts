import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AssetLocationModel = runtime.Types.Result.DefaultSelection<Prisma.$AssetLocationPayload>;
export type AggregateAssetLocation = {
    _count: AssetLocationCountAggregateOutputType | null;
    _min: AssetLocationMinAggregateOutputType | null;
    _max: AssetLocationMaxAggregateOutputType | null;
};
export type AssetLocationMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    address: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetLocationMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    address: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetLocationCountAggregateOutputType = {
    id: number;
    name: number;
    address: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AssetLocationMinAggregateInputType = {
    id?: true;
    name?: true;
    address?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetLocationMaxAggregateInputType = {
    id?: true;
    name?: true;
    address?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetLocationCountAggregateInputType = {
    id?: true;
    name?: true;
    address?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AssetLocationAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetLocationWhereInput;
    orderBy?: Prisma.AssetLocationOrderByWithRelationInput | Prisma.AssetLocationOrderByWithRelationInput[];
    cursor?: Prisma.AssetLocationWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AssetLocationCountAggregateInputType;
    _min?: AssetLocationMinAggregateInputType;
    _max?: AssetLocationMaxAggregateInputType;
};
export type GetAssetLocationAggregateType<T extends AssetLocationAggregateArgs> = {
    [P in keyof T & keyof AggregateAssetLocation]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAssetLocation[P]> : Prisma.GetScalarType<T[P], AggregateAssetLocation[P]>;
};
export type AssetLocationGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetLocationWhereInput;
    orderBy?: Prisma.AssetLocationOrderByWithAggregationInput | Prisma.AssetLocationOrderByWithAggregationInput[];
    by: Prisma.AssetLocationScalarFieldEnum[] | Prisma.AssetLocationScalarFieldEnum;
    having?: Prisma.AssetLocationScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AssetLocationCountAggregateInputType | true;
    _min?: AssetLocationMinAggregateInputType;
    _max?: AssetLocationMaxAggregateInputType;
};
export type AssetLocationGroupByOutputType = {
    id: string;
    name: string;
    address: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: AssetLocationCountAggregateOutputType | null;
    _min: AssetLocationMinAggregateOutputType | null;
    _max: AssetLocationMaxAggregateOutputType | null;
};
export type GetAssetLocationGroupByPayload<T extends AssetLocationGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AssetLocationGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AssetLocationGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AssetLocationGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AssetLocationGroupByOutputType[P]>;
}>>;
export type AssetLocationWhereInput = {
    AND?: Prisma.AssetLocationWhereInput | Prisma.AssetLocationWhereInput[];
    OR?: Prisma.AssetLocationWhereInput[];
    NOT?: Prisma.AssetLocationWhereInput | Prisma.AssetLocationWhereInput[];
    id?: Prisma.UuidFilter<"AssetLocation"> | string;
    name?: Prisma.StringFilter<"AssetLocation"> | string;
    address?: Prisma.StringNullableFilter<"AssetLocation"> | string | null;
    isActive?: Prisma.BoolFilter<"AssetLocation"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AssetLocation"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetLocation"> | Date | string;
    assets?: Prisma.AssetListRelationFilter;
    assignments?: Prisma.AssetAssignmentListRelationFilter;
};
export type AssetLocationOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    assets?: Prisma.AssetOrderByRelationAggregateInput;
    assignments?: Prisma.AssetAssignmentOrderByRelationAggregateInput;
};
export type AssetLocationWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: string;
    AND?: Prisma.AssetLocationWhereInput | Prisma.AssetLocationWhereInput[];
    OR?: Prisma.AssetLocationWhereInput[];
    NOT?: Prisma.AssetLocationWhereInput | Prisma.AssetLocationWhereInput[];
    address?: Prisma.StringNullableFilter<"AssetLocation"> | string | null;
    isActive?: Prisma.BoolFilter<"AssetLocation"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AssetLocation"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetLocation"> | Date | string;
    assets?: Prisma.AssetListRelationFilter;
    assignments?: Prisma.AssetAssignmentListRelationFilter;
}, "id" | "name">;
export type AssetLocationOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AssetLocationCountOrderByAggregateInput;
    _max?: Prisma.AssetLocationMaxOrderByAggregateInput;
    _min?: Prisma.AssetLocationMinOrderByAggregateInput;
};
export type AssetLocationScalarWhereWithAggregatesInput = {
    AND?: Prisma.AssetLocationScalarWhereWithAggregatesInput | Prisma.AssetLocationScalarWhereWithAggregatesInput[];
    OR?: Prisma.AssetLocationScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AssetLocationScalarWhereWithAggregatesInput | Prisma.AssetLocationScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AssetLocation"> | string;
    name?: Prisma.StringWithAggregatesFilter<"AssetLocation"> | string;
    address?: Prisma.StringNullableWithAggregatesFilter<"AssetLocation"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"AssetLocation"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AssetLocation"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AssetLocation"> | Date | string;
};
export type AssetLocationCreateInput = {
    id?: string;
    name: string;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetCreateNestedManyWithoutCurrentLocationInput;
    assignments?: Prisma.AssetAssignmentCreateNestedManyWithoutLocationInput;
};
export type AssetLocationUncheckedCreateInput = {
    id?: string;
    name: string;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetUncheckedCreateNestedManyWithoutCurrentLocationInput;
    assignments?: Prisma.AssetAssignmentUncheckedCreateNestedManyWithoutLocationInput;
};
export type AssetLocationUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUpdateManyWithoutCurrentLocationNestedInput;
    assignments?: Prisma.AssetAssignmentUpdateManyWithoutLocationNestedInput;
};
export type AssetLocationUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUncheckedUpdateManyWithoutCurrentLocationNestedInput;
    assignments?: Prisma.AssetAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
};
export type AssetLocationCreateManyInput = {
    id?: string;
    name: string;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetLocationUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetLocationUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetLocationCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetLocationMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetLocationMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetLocationNullableScalarRelationFilter = {
    is?: Prisma.AssetLocationWhereInput | null;
    isNot?: Prisma.AssetLocationWhereInput | null;
};
export type AssetLocationCreateNestedOneWithoutAssetsInput = {
    create?: Prisma.XOR<Prisma.AssetLocationCreateWithoutAssetsInput, Prisma.AssetLocationUncheckedCreateWithoutAssetsInput>;
    connectOrCreate?: Prisma.AssetLocationCreateOrConnectWithoutAssetsInput;
    connect?: Prisma.AssetLocationWhereUniqueInput;
};
export type AssetLocationUpdateOneWithoutAssetsNestedInput = {
    create?: Prisma.XOR<Prisma.AssetLocationCreateWithoutAssetsInput, Prisma.AssetLocationUncheckedCreateWithoutAssetsInput>;
    connectOrCreate?: Prisma.AssetLocationCreateOrConnectWithoutAssetsInput;
    upsert?: Prisma.AssetLocationUpsertWithoutAssetsInput;
    disconnect?: Prisma.AssetLocationWhereInput | boolean;
    delete?: Prisma.AssetLocationWhereInput | boolean;
    connect?: Prisma.AssetLocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetLocationUpdateToOneWithWhereWithoutAssetsInput, Prisma.AssetLocationUpdateWithoutAssetsInput>, Prisma.AssetLocationUncheckedUpdateWithoutAssetsInput>;
};
export type AssetLocationCreateNestedOneWithoutAssignmentsInput = {
    create?: Prisma.XOR<Prisma.AssetLocationCreateWithoutAssignmentsInput, Prisma.AssetLocationUncheckedCreateWithoutAssignmentsInput>;
    connectOrCreate?: Prisma.AssetLocationCreateOrConnectWithoutAssignmentsInput;
    connect?: Prisma.AssetLocationWhereUniqueInput;
};
export type AssetLocationUpdateOneWithoutAssignmentsNestedInput = {
    create?: Prisma.XOR<Prisma.AssetLocationCreateWithoutAssignmentsInput, Prisma.AssetLocationUncheckedCreateWithoutAssignmentsInput>;
    connectOrCreate?: Prisma.AssetLocationCreateOrConnectWithoutAssignmentsInput;
    upsert?: Prisma.AssetLocationUpsertWithoutAssignmentsInput;
    disconnect?: Prisma.AssetLocationWhereInput | boolean;
    delete?: Prisma.AssetLocationWhereInput | boolean;
    connect?: Prisma.AssetLocationWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetLocationUpdateToOneWithWhereWithoutAssignmentsInput, Prisma.AssetLocationUpdateWithoutAssignmentsInput>, Prisma.AssetLocationUncheckedUpdateWithoutAssignmentsInput>;
};
export type AssetLocationCreateWithoutAssetsInput = {
    id?: string;
    name: string;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignments?: Prisma.AssetAssignmentCreateNestedManyWithoutLocationInput;
};
export type AssetLocationUncheckedCreateWithoutAssetsInput = {
    id?: string;
    name: string;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignments?: Prisma.AssetAssignmentUncheckedCreateNestedManyWithoutLocationInput;
};
export type AssetLocationCreateOrConnectWithoutAssetsInput = {
    where: Prisma.AssetLocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetLocationCreateWithoutAssetsInput, Prisma.AssetLocationUncheckedCreateWithoutAssetsInput>;
};
export type AssetLocationUpsertWithoutAssetsInput = {
    update: Prisma.XOR<Prisma.AssetLocationUpdateWithoutAssetsInput, Prisma.AssetLocationUncheckedUpdateWithoutAssetsInput>;
    create: Prisma.XOR<Prisma.AssetLocationCreateWithoutAssetsInput, Prisma.AssetLocationUncheckedCreateWithoutAssetsInput>;
    where?: Prisma.AssetLocationWhereInput;
};
export type AssetLocationUpdateToOneWithWhereWithoutAssetsInput = {
    where?: Prisma.AssetLocationWhereInput;
    data: Prisma.XOR<Prisma.AssetLocationUpdateWithoutAssetsInput, Prisma.AssetLocationUncheckedUpdateWithoutAssetsInput>;
};
export type AssetLocationUpdateWithoutAssetsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignments?: Prisma.AssetAssignmentUpdateManyWithoutLocationNestedInput;
};
export type AssetLocationUncheckedUpdateWithoutAssetsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignments?: Prisma.AssetAssignmentUncheckedUpdateManyWithoutLocationNestedInput;
};
export type AssetLocationCreateWithoutAssignmentsInput = {
    id?: string;
    name: string;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetCreateNestedManyWithoutCurrentLocationInput;
};
export type AssetLocationUncheckedCreateWithoutAssignmentsInput = {
    id?: string;
    name: string;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetUncheckedCreateNestedManyWithoutCurrentLocationInput;
};
export type AssetLocationCreateOrConnectWithoutAssignmentsInput = {
    where: Prisma.AssetLocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetLocationCreateWithoutAssignmentsInput, Prisma.AssetLocationUncheckedCreateWithoutAssignmentsInput>;
};
export type AssetLocationUpsertWithoutAssignmentsInput = {
    update: Prisma.XOR<Prisma.AssetLocationUpdateWithoutAssignmentsInput, Prisma.AssetLocationUncheckedUpdateWithoutAssignmentsInput>;
    create: Prisma.XOR<Prisma.AssetLocationCreateWithoutAssignmentsInput, Prisma.AssetLocationUncheckedCreateWithoutAssignmentsInput>;
    where?: Prisma.AssetLocationWhereInput;
};
export type AssetLocationUpdateToOneWithWhereWithoutAssignmentsInput = {
    where?: Prisma.AssetLocationWhereInput;
    data: Prisma.XOR<Prisma.AssetLocationUpdateWithoutAssignmentsInput, Prisma.AssetLocationUncheckedUpdateWithoutAssignmentsInput>;
};
export type AssetLocationUpdateWithoutAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUpdateManyWithoutCurrentLocationNestedInput;
};
export type AssetLocationUncheckedUpdateWithoutAssignmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUncheckedUpdateManyWithoutCurrentLocationNestedInput;
};
export type AssetLocationCountOutputType = {
    assets: number;
    assignments: number;
};
export type AssetLocationCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assets?: boolean | AssetLocationCountOutputTypeCountAssetsArgs;
    assignments?: boolean | AssetLocationCountOutputTypeCountAssignmentsArgs;
};
export type AssetLocationCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationCountOutputTypeSelect<ExtArgs> | null;
};
export type AssetLocationCountOutputTypeCountAssetsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetWhereInput;
};
export type AssetLocationCountOutputTypeCountAssignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetAssignmentWhereInput;
};
export type AssetLocationSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    address?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    assets?: boolean | Prisma.AssetLocation$assetsArgs<ExtArgs>;
    assignments?: boolean | Prisma.AssetLocation$assignmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.AssetLocationCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["assetLocation"]>;
export type AssetLocationSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    address?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["assetLocation"]>;
export type AssetLocationSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    address?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["assetLocation"]>;
export type AssetLocationSelectScalar = {
    id?: boolean;
    name?: boolean;
    address?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AssetLocationOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "address" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["assetLocation"]>;
export type AssetLocationInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assets?: boolean | Prisma.AssetLocation$assetsArgs<ExtArgs>;
    assignments?: boolean | Prisma.AssetLocation$assignmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.AssetLocationCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AssetLocationIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type AssetLocationIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $AssetLocationPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AssetLocation";
    objects: {
        assets: Prisma.$AssetPayload<ExtArgs>[];
        assignments: Prisma.$AssetAssignmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        address: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["assetLocation"]>;
    composites: {};
};
export type AssetLocationGetPayload<S extends boolean | null | undefined | AssetLocationDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload, S>;
export type AssetLocationCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AssetLocationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AssetLocationCountAggregateInputType | true;
};
export interface AssetLocationDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AssetLocation'];
        meta: {
            name: 'AssetLocation';
        };
    };
    findUnique<T extends AssetLocationFindUniqueArgs>(args: Prisma.SelectSubset<T, AssetLocationFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AssetLocationClient<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AssetLocationFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AssetLocationFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetLocationClient<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AssetLocationFindFirstArgs>(args?: Prisma.SelectSubset<T, AssetLocationFindFirstArgs<ExtArgs>>): Prisma.Prisma__AssetLocationClient<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AssetLocationFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AssetLocationFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetLocationClient<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AssetLocationFindManyArgs>(args?: Prisma.SelectSubset<T, AssetLocationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AssetLocationCreateArgs>(args: Prisma.SelectSubset<T, AssetLocationCreateArgs<ExtArgs>>): Prisma.Prisma__AssetLocationClient<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AssetLocationCreateManyArgs>(args?: Prisma.SelectSubset<T, AssetLocationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AssetLocationCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AssetLocationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AssetLocationDeleteArgs>(args: Prisma.SelectSubset<T, AssetLocationDeleteArgs<ExtArgs>>): Prisma.Prisma__AssetLocationClient<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AssetLocationUpdateArgs>(args: Prisma.SelectSubset<T, AssetLocationUpdateArgs<ExtArgs>>): Prisma.Prisma__AssetLocationClient<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AssetLocationDeleteManyArgs>(args?: Prisma.SelectSubset<T, AssetLocationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AssetLocationUpdateManyArgs>(args: Prisma.SelectSubset<T, AssetLocationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AssetLocationUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AssetLocationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AssetLocationUpsertArgs>(args: Prisma.SelectSubset<T, AssetLocationUpsertArgs<ExtArgs>>): Prisma.Prisma__AssetLocationClient<runtime.Types.Result.GetResult<Prisma.$AssetLocationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AssetLocationCountArgs>(args?: Prisma.Subset<T, AssetLocationCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AssetLocationCountAggregateOutputType> : number>;
    aggregate<T extends AssetLocationAggregateArgs>(args: Prisma.Subset<T, AssetLocationAggregateArgs>): Prisma.PrismaPromise<GetAssetLocationAggregateType<T>>;
    groupBy<T extends AssetLocationGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AssetLocationGroupByArgs['orderBy'];
    } : {
        orderBy?: AssetLocationGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AssetLocationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssetLocationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AssetLocationFieldRefs;
}
export interface Prisma__AssetLocationClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    assets<T extends Prisma.AssetLocation$assetsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetLocation$assetsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    assignments<T extends Prisma.AssetLocation$assignmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetLocation$assignmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AssetLocationFieldRefs {
    readonly id: Prisma.FieldRef<"AssetLocation", 'String'>;
    readonly name: Prisma.FieldRef<"AssetLocation", 'String'>;
    readonly address: Prisma.FieldRef<"AssetLocation", 'String'>;
    readonly isActive: Prisma.FieldRef<"AssetLocation", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"AssetLocation", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AssetLocation", 'DateTime'>;
}
export type AssetLocationFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    where: Prisma.AssetLocationWhereUniqueInput;
};
export type AssetLocationFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    where: Prisma.AssetLocationWhereUniqueInput;
};
export type AssetLocationFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    where?: Prisma.AssetLocationWhereInput;
    orderBy?: Prisma.AssetLocationOrderByWithRelationInput | Prisma.AssetLocationOrderByWithRelationInput[];
    cursor?: Prisma.AssetLocationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetLocationScalarFieldEnum | Prisma.AssetLocationScalarFieldEnum[];
};
export type AssetLocationFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    where?: Prisma.AssetLocationWhereInput;
    orderBy?: Prisma.AssetLocationOrderByWithRelationInput | Prisma.AssetLocationOrderByWithRelationInput[];
    cursor?: Prisma.AssetLocationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetLocationScalarFieldEnum | Prisma.AssetLocationScalarFieldEnum[];
};
export type AssetLocationFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    where?: Prisma.AssetLocationWhereInput;
    orderBy?: Prisma.AssetLocationOrderByWithRelationInput | Prisma.AssetLocationOrderByWithRelationInput[];
    cursor?: Prisma.AssetLocationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetLocationScalarFieldEnum | Prisma.AssetLocationScalarFieldEnum[];
};
export type AssetLocationCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetLocationCreateInput, Prisma.AssetLocationUncheckedCreateInput>;
};
export type AssetLocationCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AssetLocationCreateManyInput | Prisma.AssetLocationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetLocationCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    data: Prisma.AssetLocationCreateManyInput | Prisma.AssetLocationCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetLocationUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetLocationUpdateInput, Prisma.AssetLocationUncheckedUpdateInput>;
    where: Prisma.AssetLocationWhereUniqueInput;
};
export type AssetLocationUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AssetLocationUpdateManyMutationInput, Prisma.AssetLocationUncheckedUpdateManyInput>;
    where?: Prisma.AssetLocationWhereInput;
    limit?: number;
};
export type AssetLocationUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetLocationUpdateManyMutationInput, Prisma.AssetLocationUncheckedUpdateManyInput>;
    where?: Prisma.AssetLocationWhereInput;
    limit?: number;
};
export type AssetLocationUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    where: Prisma.AssetLocationWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetLocationCreateInput, Prisma.AssetLocationUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AssetLocationUpdateInput, Prisma.AssetLocationUncheckedUpdateInput>;
};
export type AssetLocationDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
    where: Prisma.AssetLocationWhereUniqueInput;
};
export type AssetLocationDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetLocationWhereInput;
    limit?: number;
};
export type AssetLocation$assetsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AssetLocation$assignmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetAssignmentSelect<ExtArgs> | null;
    omit?: Prisma.AssetAssignmentOmit<ExtArgs> | null;
    include?: Prisma.AssetAssignmentInclude<ExtArgs> | null;
    where?: Prisma.AssetAssignmentWhereInput;
    orderBy?: Prisma.AssetAssignmentOrderByWithRelationInput | Prisma.AssetAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.AssetAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetAssignmentScalarFieldEnum | Prisma.AssetAssignmentScalarFieldEnum[];
};
export type AssetLocationDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetLocationSelect<ExtArgs> | null;
    omit?: Prisma.AssetLocationOmit<ExtArgs> | null;
    include?: Prisma.AssetLocationInclude<ExtArgs> | null;
};
