import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AssetVendorModel = runtime.Types.Result.DefaultSelection<Prisma.$AssetVendorPayload>;
export type AggregateAssetVendor = {
    _count: AssetVendorCountAggregateOutputType | null;
    _min: AssetVendorMinAggregateOutputType | null;
    _max: AssetVendorMaxAggregateOutputType | null;
};
export type AssetVendorMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    contactEmail: string | null;
    contactPhone: string | null;
    address: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetVendorMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    contactEmail: string | null;
    contactPhone: string | null;
    address: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetVendorCountAggregateOutputType = {
    id: number;
    name: number;
    contactEmail: number;
    contactPhone: number;
    address: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AssetVendorMinAggregateInputType = {
    id?: true;
    name?: true;
    contactEmail?: true;
    contactPhone?: true;
    address?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetVendorMaxAggregateInputType = {
    id?: true;
    name?: true;
    contactEmail?: true;
    contactPhone?: true;
    address?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetVendorCountAggregateInputType = {
    id?: true;
    name?: true;
    contactEmail?: true;
    contactPhone?: true;
    address?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AssetVendorAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetVendorWhereInput;
    orderBy?: Prisma.AssetVendorOrderByWithRelationInput | Prisma.AssetVendorOrderByWithRelationInput[];
    cursor?: Prisma.AssetVendorWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AssetVendorCountAggregateInputType;
    _min?: AssetVendorMinAggregateInputType;
    _max?: AssetVendorMaxAggregateInputType;
};
export type GetAssetVendorAggregateType<T extends AssetVendorAggregateArgs> = {
    [P in keyof T & keyof AggregateAssetVendor]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAssetVendor[P]> : Prisma.GetScalarType<T[P], AggregateAssetVendor[P]>;
};
export type AssetVendorGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetVendorWhereInput;
    orderBy?: Prisma.AssetVendorOrderByWithAggregationInput | Prisma.AssetVendorOrderByWithAggregationInput[];
    by: Prisma.AssetVendorScalarFieldEnum[] | Prisma.AssetVendorScalarFieldEnum;
    having?: Prisma.AssetVendorScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AssetVendorCountAggregateInputType | true;
    _min?: AssetVendorMinAggregateInputType;
    _max?: AssetVendorMaxAggregateInputType;
};
export type AssetVendorGroupByOutputType = {
    id: string;
    name: string;
    contactEmail: string | null;
    contactPhone: string | null;
    address: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: AssetVendorCountAggregateOutputType | null;
    _min: AssetVendorMinAggregateOutputType | null;
    _max: AssetVendorMaxAggregateOutputType | null;
};
export type GetAssetVendorGroupByPayload<T extends AssetVendorGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AssetVendorGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AssetVendorGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AssetVendorGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AssetVendorGroupByOutputType[P]>;
}>>;
export type AssetVendorWhereInput = {
    AND?: Prisma.AssetVendorWhereInput | Prisma.AssetVendorWhereInput[];
    OR?: Prisma.AssetVendorWhereInput[];
    NOT?: Prisma.AssetVendorWhereInput | Prisma.AssetVendorWhereInput[];
    id?: Prisma.UuidFilter<"AssetVendor"> | string;
    name?: Prisma.StringFilter<"AssetVendor"> | string;
    contactEmail?: Prisma.StringNullableFilter<"AssetVendor"> | string | null;
    contactPhone?: Prisma.StringNullableFilter<"AssetVendor"> | string | null;
    address?: Prisma.StringNullableFilter<"AssetVendor"> | string | null;
    isActive?: Prisma.BoolFilter<"AssetVendor"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AssetVendor"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetVendor"> | Date | string;
    assets?: Prisma.AssetListRelationFilter;
    maintenanceRecords?: Prisma.AssetMaintenanceListRelationFilter;
};
export type AssetVendorOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    contactEmail?: Prisma.SortOrderInput | Prisma.SortOrder;
    contactPhone?: Prisma.SortOrderInput | Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    assets?: Prisma.AssetOrderByRelationAggregateInput;
    maintenanceRecords?: Prisma.AssetMaintenanceOrderByRelationAggregateInput;
};
export type AssetVendorWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: string;
    AND?: Prisma.AssetVendorWhereInput | Prisma.AssetVendorWhereInput[];
    OR?: Prisma.AssetVendorWhereInput[];
    NOT?: Prisma.AssetVendorWhereInput | Prisma.AssetVendorWhereInput[];
    contactEmail?: Prisma.StringNullableFilter<"AssetVendor"> | string | null;
    contactPhone?: Prisma.StringNullableFilter<"AssetVendor"> | string | null;
    address?: Prisma.StringNullableFilter<"AssetVendor"> | string | null;
    isActive?: Prisma.BoolFilter<"AssetVendor"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"AssetVendor"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetVendor"> | Date | string;
    assets?: Prisma.AssetListRelationFilter;
    maintenanceRecords?: Prisma.AssetMaintenanceListRelationFilter;
}, "id" | "name">;
export type AssetVendorOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    contactEmail?: Prisma.SortOrderInput | Prisma.SortOrder;
    contactPhone?: Prisma.SortOrderInput | Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AssetVendorCountOrderByAggregateInput;
    _max?: Prisma.AssetVendorMaxOrderByAggregateInput;
    _min?: Prisma.AssetVendorMinOrderByAggregateInput;
};
export type AssetVendorScalarWhereWithAggregatesInput = {
    AND?: Prisma.AssetVendorScalarWhereWithAggregatesInput | Prisma.AssetVendorScalarWhereWithAggregatesInput[];
    OR?: Prisma.AssetVendorScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AssetVendorScalarWhereWithAggregatesInput | Prisma.AssetVendorScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AssetVendor"> | string;
    name?: Prisma.StringWithAggregatesFilter<"AssetVendor"> | string;
    contactEmail?: Prisma.StringNullableWithAggregatesFilter<"AssetVendor"> | string | null;
    contactPhone?: Prisma.StringNullableWithAggregatesFilter<"AssetVendor"> | string | null;
    address?: Prisma.StringNullableWithAggregatesFilter<"AssetVendor"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"AssetVendor"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AssetVendor"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AssetVendor"> | Date | string;
};
export type AssetVendorCreateInput = {
    id?: string;
    name: string;
    contactEmail?: string | null;
    contactPhone?: string | null;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetCreateNestedManyWithoutPurchaseVendorInput;
    maintenanceRecords?: Prisma.AssetMaintenanceCreateNestedManyWithoutVendorInput;
};
export type AssetVendorUncheckedCreateInput = {
    id?: string;
    name: string;
    contactEmail?: string | null;
    contactPhone?: string | null;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetUncheckedCreateNestedManyWithoutPurchaseVendorInput;
    maintenanceRecords?: Prisma.AssetMaintenanceUncheckedCreateNestedManyWithoutVendorInput;
};
export type AssetVendorUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contactEmail?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contactPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUpdateManyWithoutPurchaseVendorNestedInput;
    maintenanceRecords?: Prisma.AssetMaintenanceUpdateManyWithoutVendorNestedInput;
};
export type AssetVendorUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contactEmail?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contactPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUncheckedUpdateManyWithoutPurchaseVendorNestedInput;
    maintenanceRecords?: Prisma.AssetMaintenanceUncheckedUpdateManyWithoutVendorNestedInput;
};
export type AssetVendorCreateManyInput = {
    id?: string;
    name: string;
    contactEmail?: string | null;
    contactPhone?: string | null;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetVendorUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contactEmail?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contactPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetVendorUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contactEmail?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contactPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetVendorCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    contactEmail?: Prisma.SortOrder;
    contactPhone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetVendorMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    contactEmail?: Prisma.SortOrder;
    contactPhone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetVendorMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    contactEmail?: Prisma.SortOrder;
    contactPhone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetVendorNullableScalarRelationFilter = {
    is?: Prisma.AssetVendorWhereInput | null;
    isNot?: Prisma.AssetVendorWhereInput | null;
};
export type AssetVendorCreateNestedOneWithoutAssetsInput = {
    create?: Prisma.XOR<Prisma.AssetVendorCreateWithoutAssetsInput, Prisma.AssetVendorUncheckedCreateWithoutAssetsInput>;
    connectOrCreate?: Prisma.AssetVendorCreateOrConnectWithoutAssetsInput;
    connect?: Prisma.AssetVendorWhereUniqueInput;
};
export type AssetVendorUpdateOneWithoutAssetsNestedInput = {
    create?: Prisma.XOR<Prisma.AssetVendorCreateWithoutAssetsInput, Prisma.AssetVendorUncheckedCreateWithoutAssetsInput>;
    connectOrCreate?: Prisma.AssetVendorCreateOrConnectWithoutAssetsInput;
    upsert?: Prisma.AssetVendorUpsertWithoutAssetsInput;
    disconnect?: Prisma.AssetVendorWhereInput | boolean;
    delete?: Prisma.AssetVendorWhereInput | boolean;
    connect?: Prisma.AssetVendorWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetVendorUpdateToOneWithWhereWithoutAssetsInput, Prisma.AssetVendorUpdateWithoutAssetsInput>, Prisma.AssetVendorUncheckedUpdateWithoutAssetsInput>;
};
export type AssetVendorCreateNestedOneWithoutMaintenanceRecordsInput = {
    create?: Prisma.XOR<Prisma.AssetVendorCreateWithoutMaintenanceRecordsInput, Prisma.AssetVendorUncheckedCreateWithoutMaintenanceRecordsInput>;
    connectOrCreate?: Prisma.AssetVendorCreateOrConnectWithoutMaintenanceRecordsInput;
    connect?: Prisma.AssetVendorWhereUniqueInput;
};
export type AssetVendorUpdateOneWithoutMaintenanceRecordsNestedInput = {
    create?: Prisma.XOR<Prisma.AssetVendorCreateWithoutMaintenanceRecordsInput, Prisma.AssetVendorUncheckedCreateWithoutMaintenanceRecordsInput>;
    connectOrCreate?: Prisma.AssetVendorCreateOrConnectWithoutMaintenanceRecordsInput;
    upsert?: Prisma.AssetVendorUpsertWithoutMaintenanceRecordsInput;
    disconnect?: Prisma.AssetVendorWhereInput | boolean;
    delete?: Prisma.AssetVendorWhereInput | boolean;
    connect?: Prisma.AssetVendorWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetVendorUpdateToOneWithWhereWithoutMaintenanceRecordsInput, Prisma.AssetVendorUpdateWithoutMaintenanceRecordsInput>, Prisma.AssetVendorUncheckedUpdateWithoutMaintenanceRecordsInput>;
};
export type AssetVendorCreateWithoutAssetsInput = {
    id?: string;
    name: string;
    contactEmail?: string | null;
    contactPhone?: string | null;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    maintenanceRecords?: Prisma.AssetMaintenanceCreateNestedManyWithoutVendorInput;
};
export type AssetVendorUncheckedCreateWithoutAssetsInput = {
    id?: string;
    name: string;
    contactEmail?: string | null;
    contactPhone?: string | null;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    maintenanceRecords?: Prisma.AssetMaintenanceUncheckedCreateNestedManyWithoutVendorInput;
};
export type AssetVendorCreateOrConnectWithoutAssetsInput = {
    where: Prisma.AssetVendorWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetVendorCreateWithoutAssetsInput, Prisma.AssetVendorUncheckedCreateWithoutAssetsInput>;
};
export type AssetVendorUpsertWithoutAssetsInput = {
    update: Prisma.XOR<Prisma.AssetVendorUpdateWithoutAssetsInput, Prisma.AssetVendorUncheckedUpdateWithoutAssetsInput>;
    create: Prisma.XOR<Prisma.AssetVendorCreateWithoutAssetsInput, Prisma.AssetVendorUncheckedCreateWithoutAssetsInput>;
    where?: Prisma.AssetVendorWhereInput;
};
export type AssetVendorUpdateToOneWithWhereWithoutAssetsInput = {
    where?: Prisma.AssetVendorWhereInput;
    data: Prisma.XOR<Prisma.AssetVendorUpdateWithoutAssetsInput, Prisma.AssetVendorUncheckedUpdateWithoutAssetsInput>;
};
export type AssetVendorUpdateWithoutAssetsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contactEmail?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contactPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    maintenanceRecords?: Prisma.AssetMaintenanceUpdateManyWithoutVendorNestedInput;
};
export type AssetVendorUncheckedUpdateWithoutAssetsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contactEmail?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contactPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    maintenanceRecords?: Prisma.AssetMaintenanceUncheckedUpdateManyWithoutVendorNestedInput;
};
export type AssetVendorCreateWithoutMaintenanceRecordsInput = {
    id?: string;
    name: string;
    contactEmail?: string | null;
    contactPhone?: string | null;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetCreateNestedManyWithoutPurchaseVendorInput;
};
export type AssetVendorUncheckedCreateWithoutMaintenanceRecordsInput = {
    id?: string;
    name: string;
    contactEmail?: string | null;
    contactPhone?: string | null;
    address?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assets?: Prisma.AssetUncheckedCreateNestedManyWithoutPurchaseVendorInput;
};
export type AssetVendorCreateOrConnectWithoutMaintenanceRecordsInput = {
    where: Prisma.AssetVendorWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetVendorCreateWithoutMaintenanceRecordsInput, Prisma.AssetVendorUncheckedCreateWithoutMaintenanceRecordsInput>;
};
export type AssetVendorUpsertWithoutMaintenanceRecordsInput = {
    update: Prisma.XOR<Prisma.AssetVendorUpdateWithoutMaintenanceRecordsInput, Prisma.AssetVendorUncheckedUpdateWithoutMaintenanceRecordsInput>;
    create: Prisma.XOR<Prisma.AssetVendorCreateWithoutMaintenanceRecordsInput, Prisma.AssetVendorUncheckedCreateWithoutMaintenanceRecordsInput>;
    where?: Prisma.AssetVendorWhereInput;
};
export type AssetVendorUpdateToOneWithWhereWithoutMaintenanceRecordsInput = {
    where?: Prisma.AssetVendorWhereInput;
    data: Prisma.XOR<Prisma.AssetVendorUpdateWithoutMaintenanceRecordsInput, Prisma.AssetVendorUncheckedUpdateWithoutMaintenanceRecordsInput>;
};
export type AssetVendorUpdateWithoutMaintenanceRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contactEmail?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contactPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUpdateManyWithoutPurchaseVendorNestedInput;
};
export type AssetVendorUncheckedUpdateWithoutMaintenanceRecordsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contactEmail?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contactPhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assets?: Prisma.AssetUncheckedUpdateManyWithoutPurchaseVendorNestedInput;
};
export type AssetVendorCountOutputType = {
    assets: number;
    maintenanceRecords: number;
};
export type AssetVendorCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assets?: boolean | AssetVendorCountOutputTypeCountAssetsArgs;
    maintenanceRecords?: boolean | AssetVendorCountOutputTypeCountMaintenanceRecordsArgs;
};
export type AssetVendorCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorCountOutputTypeSelect<ExtArgs> | null;
};
export type AssetVendorCountOutputTypeCountAssetsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetWhereInput;
};
export type AssetVendorCountOutputTypeCountMaintenanceRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetMaintenanceWhereInput;
};
export type AssetVendorSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    contactEmail?: boolean;
    contactPhone?: boolean;
    address?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    assets?: boolean | Prisma.AssetVendor$assetsArgs<ExtArgs>;
    maintenanceRecords?: boolean | Prisma.AssetVendor$maintenanceRecordsArgs<ExtArgs>;
    _count?: boolean | Prisma.AssetVendorCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["assetVendor"]>;
export type AssetVendorSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    contactEmail?: boolean;
    contactPhone?: boolean;
    address?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["assetVendor"]>;
export type AssetVendorSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    contactEmail?: boolean;
    contactPhone?: boolean;
    address?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["assetVendor"]>;
export type AssetVendorSelectScalar = {
    id?: boolean;
    name?: boolean;
    contactEmail?: boolean;
    contactPhone?: boolean;
    address?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AssetVendorOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "contactEmail" | "contactPhone" | "address" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["assetVendor"]>;
export type AssetVendorInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assets?: boolean | Prisma.AssetVendor$assetsArgs<ExtArgs>;
    maintenanceRecords?: boolean | Prisma.AssetVendor$maintenanceRecordsArgs<ExtArgs>;
    _count?: boolean | Prisma.AssetVendorCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AssetVendorIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type AssetVendorIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $AssetVendorPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AssetVendor";
    objects: {
        assets: Prisma.$AssetPayload<ExtArgs>[];
        maintenanceRecords: Prisma.$AssetMaintenancePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        contactEmail: string | null;
        contactPhone: string | null;
        address: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["assetVendor"]>;
    composites: {};
};
export type AssetVendorGetPayload<S extends boolean | null | undefined | AssetVendorDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload, S>;
export type AssetVendorCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AssetVendorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AssetVendorCountAggregateInputType | true;
};
export interface AssetVendorDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AssetVendor'];
        meta: {
            name: 'AssetVendor';
        };
    };
    findUnique<T extends AssetVendorFindUniqueArgs>(args: Prisma.SelectSubset<T, AssetVendorFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AssetVendorFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AssetVendorFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AssetVendorFindFirstArgs>(args?: Prisma.SelectSubset<T, AssetVendorFindFirstArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AssetVendorFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AssetVendorFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AssetVendorFindManyArgs>(args?: Prisma.SelectSubset<T, AssetVendorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AssetVendorCreateArgs>(args: Prisma.SelectSubset<T, AssetVendorCreateArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AssetVendorCreateManyArgs>(args?: Prisma.SelectSubset<T, AssetVendorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AssetVendorCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AssetVendorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AssetVendorDeleteArgs>(args: Prisma.SelectSubset<T, AssetVendorDeleteArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AssetVendorUpdateArgs>(args: Prisma.SelectSubset<T, AssetVendorUpdateArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AssetVendorDeleteManyArgs>(args?: Prisma.SelectSubset<T, AssetVendorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AssetVendorUpdateManyArgs>(args: Prisma.SelectSubset<T, AssetVendorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AssetVendorUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AssetVendorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AssetVendorUpsertArgs>(args: Prisma.SelectSubset<T, AssetVendorUpsertArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AssetVendorCountArgs>(args?: Prisma.Subset<T, AssetVendorCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AssetVendorCountAggregateOutputType> : number>;
    aggregate<T extends AssetVendorAggregateArgs>(args: Prisma.Subset<T, AssetVendorAggregateArgs>): Prisma.PrismaPromise<GetAssetVendorAggregateType<T>>;
    groupBy<T extends AssetVendorGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AssetVendorGroupByArgs['orderBy'];
    } : {
        orderBy?: AssetVendorGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AssetVendorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssetVendorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AssetVendorFieldRefs;
}
export interface Prisma__AssetVendorClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    assets<T extends Prisma.AssetVendor$assetsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetVendor$assetsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    maintenanceRecords<T extends Prisma.AssetVendor$maintenanceRecordsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetVendor$maintenanceRecordsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AssetVendorFieldRefs {
    readonly id: Prisma.FieldRef<"AssetVendor", 'String'>;
    readonly name: Prisma.FieldRef<"AssetVendor", 'String'>;
    readonly contactEmail: Prisma.FieldRef<"AssetVendor", 'String'>;
    readonly contactPhone: Prisma.FieldRef<"AssetVendor", 'String'>;
    readonly address: Prisma.FieldRef<"AssetVendor", 'String'>;
    readonly isActive: Prisma.FieldRef<"AssetVendor", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"AssetVendor", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AssetVendor", 'DateTime'>;
}
export type AssetVendorFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    where: Prisma.AssetVendorWhereUniqueInput;
};
export type AssetVendorFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    where: Prisma.AssetVendorWhereUniqueInput;
};
export type AssetVendorFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    where?: Prisma.AssetVendorWhereInput;
    orderBy?: Prisma.AssetVendorOrderByWithRelationInput | Prisma.AssetVendorOrderByWithRelationInput[];
    cursor?: Prisma.AssetVendorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetVendorScalarFieldEnum | Prisma.AssetVendorScalarFieldEnum[];
};
export type AssetVendorFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    where?: Prisma.AssetVendorWhereInput;
    orderBy?: Prisma.AssetVendorOrderByWithRelationInput | Prisma.AssetVendorOrderByWithRelationInput[];
    cursor?: Prisma.AssetVendorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetVendorScalarFieldEnum | Prisma.AssetVendorScalarFieldEnum[];
};
export type AssetVendorFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    where?: Prisma.AssetVendorWhereInput;
    orderBy?: Prisma.AssetVendorOrderByWithRelationInput | Prisma.AssetVendorOrderByWithRelationInput[];
    cursor?: Prisma.AssetVendorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetVendorScalarFieldEnum | Prisma.AssetVendorScalarFieldEnum[];
};
export type AssetVendorCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetVendorCreateInput, Prisma.AssetVendorUncheckedCreateInput>;
};
export type AssetVendorCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AssetVendorCreateManyInput | Prisma.AssetVendorCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetVendorCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    data: Prisma.AssetVendorCreateManyInput | Prisma.AssetVendorCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetVendorUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetVendorUpdateInput, Prisma.AssetVendorUncheckedUpdateInput>;
    where: Prisma.AssetVendorWhereUniqueInput;
};
export type AssetVendorUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AssetVendorUpdateManyMutationInput, Prisma.AssetVendorUncheckedUpdateManyInput>;
    where?: Prisma.AssetVendorWhereInput;
    limit?: number;
};
export type AssetVendorUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetVendorUpdateManyMutationInput, Prisma.AssetVendorUncheckedUpdateManyInput>;
    where?: Prisma.AssetVendorWhereInput;
    limit?: number;
};
export type AssetVendorUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    where: Prisma.AssetVendorWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetVendorCreateInput, Prisma.AssetVendorUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AssetVendorUpdateInput, Prisma.AssetVendorUncheckedUpdateInput>;
};
export type AssetVendorDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    where: Prisma.AssetVendorWhereUniqueInput;
};
export type AssetVendorDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetVendorWhereInput;
    limit?: number;
};
export type AssetVendor$assetsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AssetVendor$maintenanceRecordsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
    where?: Prisma.AssetMaintenanceWhereInput;
    orderBy?: Prisma.AssetMaintenanceOrderByWithRelationInput | Prisma.AssetMaintenanceOrderByWithRelationInput[];
    cursor?: Prisma.AssetMaintenanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetMaintenanceScalarFieldEnum | Prisma.AssetMaintenanceScalarFieldEnum[];
};
export type AssetVendorDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
};
