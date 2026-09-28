import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AssetDocumentModel = runtime.Types.Result.DefaultSelection<Prisma.$AssetDocumentPayload>;
export type AggregateAssetDocument = {
    _count: AssetDocumentCountAggregateOutputType | null;
    _avg: AssetDocumentAvgAggregateOutputType | null;
    _sum: AssetDocumentSumAggregateOutputType | null;
    _min: AssetDocumentMinAggregateOutputType | null;
    _max: AssetDocumentMaxAggregateOutputType | null;
};
export type AssetDocumentAvgAggregateOutputType = {
    fileSize: number | null;
};
export type AssetDocumentSumAggregateOutputType = {
    fileSize: bigint | null;
};
export type AssetDocumentMinAggregateOutputType = {
    id: string | null;
    assetId: string | null;
    documentType: string | null;
    documentName: string | null;
    storagePath: string | null;
    fileSize: bigint | null;
    mimeType: string | null;
    uploadedBy: string | null;
    uploadedAt: Date | null;
    createdAt: Date | null;
};
export type AssetDocumentMaxAggregateOutputType = {
    id: string | null;
    assetId: string | null;
    documentType: string | null;
    documentName: string | null;
    storagePath: string | null;
    fileSize: bigint | null;
    mimeType: string | null;
    uploadedBy: string | null;
    uploadedAt: Date | null;
    createdAt: Date | null;
};
export type AssetDocumentCountAggregateOutputType = {
    id: number;
    assetId: number;
    documentType: number;
    documentName: number;
    storagePath: number;
    fileSize: number;
    mimeType: number;
    uploadedBy: number;
    uploadedAt: number;
    createdAt: number;
    _all: number;
};
export type AssetDocumentAvgAggregateInputType = {
    fileSize?: true;
};
export type AssetDocumentSumAggregateInputType = {
    fileSize?: true;
};
export type AssetDocumentMinAggregateInputType = {
    id?: true;
    assetId?: true;
    documentType?: true;
    documentName?: true;
    storagePath?: true;
    fileSize?: true;
    mimeType?: true;
    uploadedBy?: true;
    uploadedAt?: true;
    createdAt?: true;
};
export type AssetDocumentMaxAggregateInputType = {
    id?: true;
    assetId?: true;
    documentType?: true;
    documentName?: true;
    storagePath?: true;
    fileSize?: true;
    mimeType?: true;
    uploadedBy?: true;
    uploadedAt?: true;
    createdAt?: true;
};
export type AssetDocumentCountAggregateInputType = {
    id?: true;
    assetId?: true;
    documentType?: true;
    documentName?: true;
    storagePath?: true;
    fileSize?: true;
    mimeType?: true;
    uploadedBy?: true;
    uploadedAt?: true;
    createdAt?: true;
    _all?: true;
};
export type AssetDocumentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetDocumentWhereInput;
    orderBy?: Prisma.AssetDocumentOrderByWithRelationInput | Prisma.AssetDocumentOrderByWithRelationInput[];
    cursor?: Prisma.AssetDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AssetDocumentCountAggregateInputType;
    _avg?: AssetDocumentAvgAggregateInputType;
    _sum?: AssetDocumentSumAggregateInputType;
    _min?: AssetDocumentMinAggregateInputType;
    _max?: AssetDocumentMaxAggregateInputType;
};
export type GetAssetDocumentAggregateType<T extends AssetDocumentAggregateArgs> = {
    [P in keyof T & keyof AggregateAssetDocument]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAssetDocument[P]> : Prisma.GetScalarType<T[P], AggregateAssetDocument[P]>;
};
export type AssetDocumentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetDocumentWhereInput;
    orderBy?: Prisma.AssetDocumentOrderByWithAggregationInput | Prisma.AssetDocumentOrderByWithAggregationInput[];
    by: Prisma.AssetDocumentScalarFieldEnum[] | Prisma.AssetDocumentScalarFieldEnum;
    having?: Prisma.AssetDocumentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AssetDocumentCountAggregateInputType | true;
    _avg?: AssetDocumentAvgAggregateInputType;
    _sum?: AssetDocumentSumAggregateInputType;
    _min?: AssetDocumentMinAggregateInputType;
    _max?: AssetDocumentMaxAggregateInputType;
};
export type AssetDocumentGroupByOutputType = {
    id: string;
    assetId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize: bigint | null;
    mimeType: string | null;
    uploadedBy: string;
    uploadedAt: Date;
    createdAt: Date;
    _count: AssetDocumentCountAggregateOutputType | null;
    _avg: AssetDocumentAvgAggregateOutputType | null;
    _sum: AssetDocumentSumAggregateOutputType | null;
    _min: AssetDocumentMinAggregateOutputType | null;
    _max: AssetDocumentMaxAggregateOutputType | null;
};
export type GetAssetDocumentGroupByPayload<T extends AssetDocumentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AssetDocumentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AssetDocumentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AssetDocumentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AssetDocumentGroupByOutputType[P]>;
}>>;
export type AssetDocumentWhereInput = {
    AND?: Prisma.AssetDocumentWhereInput | Prisma.AssetDocumentWhereInput[];
    OR?: Prisma.AssetDocumentWhereInput[];
    NOT?: Prisma.AssetDocumentWhereInput | Prisma.AssetDocumentWhereInput[];
    id?: Prisma.UuidFilter<"AssetDocument"> | string;
    assetId?: Prisma.UuidFilter<"AssetDocument"> | string;
    documentType?: Prisma.StringFilter<"AssetDocument"> | string;
    documentName?: Prisma.StringFilter<"AssetDocument"> | string;
    storagePath?: Prisma.StringFilter<"AssetDocument"> | string;
    fileSize?: Prisma.BigIntNullableFilter<"AssetDocument"> | bigint | number | null;
    mimeType?: Prisma.StringNullableFilter<"AssetDocument"> | string | null;
    uploadedBy?: Prisma.UuidFilter<"AssetDocument"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"AssetDocument"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"AssetDocument"> | Date | string;
    asset?: Prisma.XOR<Prisma.AssetScalarRelationFilter, Prisma.AssetWhereInput>;
    uploadedByUser?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type AssetDocumentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrderInput | Prisma.SortOrder;
    mimeType?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    asset?: Prisma.AssetOrderByWithRelationInput;
    uploadedByUser?: Prisma.UserOrderByWithRelationInput;
};
export type AssetDocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AssetDocumentWhereInput | Prisma.AssetDocumentWhereInput[];
    OR?: Prisma.AssetDocumentWhereInput[];
    NOT?: Prisma.AssetDocumentWhereInput | Prisma.AssetDocumentWhereInput[];
    assetId?: Prisma.UuidFilter<"AssetDocument"> | string;
    documentType?: Prisma.StringFilter<"AssetDocument"> | string;
    documentName?: Prisma.StringFilter<"AssetDocument"> | string;
    storagePath?: Prisma.StringFilter<"AssetDocument"> | string;
    fileSize?: Prisma.BigIntNullableFilter<"AssetDocument"> | bigint | number | null;
    mimeType?: Prisma.StringNullableFilter<"AssetDocument"> | string | null;
    uploadedBy?: Prisma.UuidFilter<"AssetDocument"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"AssetDocument"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"AssetDocument"> | Date | string;
    asset?: Prisma.XOR<Prisma.AssetScalarRelationFilter, Prisma.AssetWhereInput>;
    uploadedByUser?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type AssetDocumentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrderInput | Prisma.SortOrder;
    mimeType?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.AssetDocumentCountOrderByAggregateInput;
    _avg?: Prisma.AssetDocumentAvgOrderByAggregateInput;
    _max?: Prisma.AssetDocumentMaxOrderByAggregateInput;
    _min?: Prisma.AssetDocumentMinOrderByAggregateInput;
    _sum?: Prisma.AssetDocumentSumOrderByAggregateInput;
};
export type AssetDocumentScalarWhereWithAggregatesInput = {
    AND?: Prisma.AssetDocumentScalarWhereWithAggregatesInput | Prisma.AssetDocumentScalarWhereWithAggregatesInput[];
    OR?: Prisma.AssetDocumentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AssetDocumentScalarWhereWithAggregatesInput | Prisma.AssetDocumentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AssetDocument"> | string;
    assetId?: Prisma.UuidWithAggregatesFilter<"AssetDocument"> | string;
    documentType?: Prisma.StringWithAggregatesFilter<"AssetDocument"> | string;
    documentName?: Prisma.StringWithAggregatesFilter<"AssetDocument"> | string;
    storagePath?: Prisma.StringWithAggregatesFilter<"AssetDocument"> | string;
    fileSize?: Prisma.BigIntNullableWithAggregatesFilter<"AssetDocument"> | bigint | number | null;
    mimeType?: Prisma.StringNullableWithAggregatesFilter<"AssetDocument"> | string | null;
    uploadedBy?: Prisma.UuidWithAggregatesFilter<"AssetDocument"> | string;
    uploadedAt?: Prisma.DateTimeWithAggregatesFilter<"AssetDocument"> | Date | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AssetDocument"> | Date | string;
};
export type AssetDocumentCreateInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    createdAt?: Date | string;
    asset: Prisma.AssetCreateNestedOneWithoutDocumentsInput;
    uploadedByUser: Prisma.UserCreateNestedOneWithoutUploadedAssetDocumentsInput;
};
export type AssetDocumentUncheckedCreateInput = {
    id?: string;
    assetId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    createdAt?: Date | string;
};
export type AssetDocumentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneRequiredWithoutDocumentsNestedInput;
    uploadedByUser?: Prisma.UserUpdateOneRequiredWithoutUploadedAssetDocumentsNestedInput;
};
export type AssetDocumentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetDocumentCreateManyInput = {
    id?: string;
    assetId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    createdAt?: Date | string;
};
export type AssetDocumentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetDocumentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetDocumentListRelationFilter = {
    every?: Prisma.AssetDocumentWhereInput;
    some?: Prisma.AssetDocumentWhereInput;
    none?: Prisma.AssetDocumentWhereInput;
};
export type AssetDocumentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AssetDocumentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AssetDocumentAvgOrderByAggregateInput = {
    fileSize?: Prisma.SortOrder;
};
export type AssetDocumentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AssetDocumentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type AssetDocumentSumOrderByAggregateInput = {
    fileSize?: Prisma.SortOrder;
};
export type AssetDocumentCreateNestedManyWithoutUploadedByUserInput = {
    create?: Prisma.XOR<Prisma.AssetDocumentCreateWithoutUploadedByUserInput, Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput> | Prisma.AssetDocumentCreateWithoutUploadedByUserInput[] | Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput[];
    connectOrCreate?: Prisma.AssetDocumentCreateOrConnectWithoutUploadedByUserInput | Prisma.AssetDocumentCreateOrConnectWithoutUploadedByUserInput[];
    createMany?: Prisma.AssetDocumentCreateManyUploadedByUserInputEnvelope;
    connect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
};
export type AssetDocumentUncheckedCreateNestedManyWithoutUploadedByUserInput = {
    create?: Prisma.XOR<Prisma.AssetDocumentCreateWithoutUploadedByUserInput, Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput> | Prisma.AssetDocumentCreateWithoutUploadedByUserInput[] | Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput[];
    connectOrCreate?: Prisma.AssetDocumentCreateOrConnectWithoutUploadedByUserInput | Prisma.AssetDocumentCreateOrConnectWithoutUploadedByUserInput[];
    createMany?: Prisma.AssetDocumentCreateManyUploadedByUserInputEnvelope;
    connect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
};
export type AssetDocumentUpdateManyWithoutUploadedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AssetDocumentCreateWithoutUploadedByUserInput, Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput> | Prisma.AssetDocumentCreateWithoutUploadedByUserInput[] | Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput[];
    connectOrCreate?: Prisma.AssetDocumentCreateOrConnectWithoutUploadedByUserInput | Prisma.AssetDocumentCreateOrConnectWithoutUploadedByUserInput[];
    upsert?: Prisma.AssetDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput | Prisma.AssetDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput[];
    createMany?: Prisma.AssetDocumentCreateManyUploadedByUserInputEnvelope;
    set?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    disconnect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    delete?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    connect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    update?: Prisma.AssetDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput | Prisma.AssetDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput[];
    updateMany?: Prisma.AssetDocumentUpdateManyWithWhereWithoutUploadedByUserInput | Prisma.AssetDocumentUpdateManyWithWhereWithoutUploadedByUserInput[];
    deleteMany?: Prisma.AssetDocumentScalarWhereInput | Prisma.AssetDocumentScalarWhereInput[];
};
export type AssetDocumentUncheckedUpdateManyWithoutUploadedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AssetDocumentCreateWithoutUploadedByUserInput, Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput> | Prisma.AssetDocumentCreateWithoutUploadedByUserInput[] | Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput[];
    connectOrCreate?: Prisma.AssetDocumentCreateOrConnectWithoutUploadedByUserInput | Prisma.AssetDocumentCreateOrConnectWithoutUploadedByUserInput[];
    upsert?: Prisma.AssetDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput | Prisma.AssetDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput[];
    createMany?: Prisma.AssetDocumentCreateManyUploadedByUserInputEnvelope;
    set?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    disconnect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    delete?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    connect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    update?: Prisma.AssetDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput | Prisma.AssetDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput[];
    updateMany?: Prisma.AssetDocumentUpdateManyWithWhereWithoutUploadedByUserInput | Prisma.AssetDocumentUpdateManyWithWhereWithoutUploadedByUserInput[];
    deleteMany?: Prisma.AssetDocumentScalarWhereInput | Prisma.AssetDocumentScalarWhereInput[];
};
export type AssetDocumentCreateNestedManyWithoutAssetInput = {
    create?: Prisma.XOR<Prisma.AssetDocumentCreateWithoutAssetInput, Prisma.AssetDocumentUncheckedCreateWithoutAssetInput> | Prisma.AssetDocumentCreateWithoutAssetInput[] | Prisma.AssetDocumentUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetDocumentCreateOrConnectWithoutAssetInput | Prisma.AssetDocumentCreateOrConnectWithoutAssetInput[];
    createMany?: Prisma.AssetDocumentCreateManyAssetInputEnvelope;
    connect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
};
export type AssetDocumentUncheckedCreateNestedManyWithoutAssetInput = {
    create?: Prisma.XOR<Prisma.AssetDocumentCreateWithoutAssetInput, Prisma.AssetDocumentUncheckedCreateWithoutAssetInput> | Prisma.AssetDocumentCreateWithoutAssetInput[] | Prisma.AssetDocumentUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetDocumentCreateOrConnectWithoutAssetInput | Prisma.AssetDocumentCreateOrConnectWithoutAssetInput[];
    createMany?: Prisma.AssetDocumentCreateManyAssetInputEnvelope;
    connect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
};
export type AssetDocumentUpdateManyWithoutAssetNestedInput = {
    create?: Prisma.XOR<Prisma.AssetDocumentCreateWithoutAssetInput, Prisma.AssetDocumentUncheckedCreateWithoutAssetInput> | Prisma.AssetDocumentCreateWithoutAssetInput[] | Prisma.AssetDocumentUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetDocumentCreateOrConnectWithoutAssetInput | Prisma.AssetDocumentCreateOrConnectWithoutAssetInput[];
    upsert?: Prisma.AssetDocumentUpsertWithWhereUniqueWithoutAssetInput | Prisma.AssetDocumentUpsertWithWhereUniqueWithoutAssetInput[];
    createMany?: Prisma.AssetDocumentCreateManyAssetInputEnvelope;
    set?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    disconnect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    delete?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    connect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    update?: Prisma.AssetDocumentUpdateWithWhereUniqueWithoutAssetInput | Prisma.AssetDocumentUpdateWithWhereUniqueWithoutAssetInput[];
    updateMany?: Prisma.AssetDocumentUpdateManyWithWhereWithoutAssetInput | Prisma.AssetDocumentUpdateManyWithWhereWithoutAssetInput[];
    deleteMany?: Prisma.AssetDocumentScalarWhereInput | Prisma.AssetDocumentScalarWhereInput[];
};
export type AssetDocumentUncheckedUpdateManyWithoutAssetNestedInput = {
    create?: Prisma.XOR<Prisma.AssetDocumentCreateWithoutAssetInput, Prisma.AssetDocumentUncheckedCreateWithoutAssetInput> | Prisma.AssetDocumentCreateWithoutAssetInput[] | Prisma.AssetDocumentUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetDocumentCreateOrConnectWithoutAssetInput | Prisma.AssetDocumentCreateOrConnectWithoutAssetInput[];
    upsert?: Prisma.AssetDocumentUpsertWithWhereUniqueWithoutAssetInput | Prisma.AssetDocumentUpsertWithWhereUniqueWithoutAssetInput[];
    createMany?: Prisma.AssetDocumentCreateManyAssetInputEnvelope;
    set?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    disconnect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    delete?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    connect?: Prisma.AssetDocumentWhereUniqueInput | Prisma.AssetDocumentWhereUniqueInput[];
    update?: Prisma.AssetDocumentUpdateWithWhereUniqueWithoutAssetInput | Prisma.AssetDocumentUpdateWithWhereUniqueWithoutAssetInput[];
    updateMany?: Prisma.AssetDocumentUpdateManyWithWhereWithoutAssetInput | Prisma.AssetDocumentUpdateManyWithWhereWithoutAssetInput[];
    deleteMany?: Prisma.AssetDocumentScalarWhereInput | Prisma.AssetDocumentScalarWhereInput[];
};
export type AssetDocumentCreateWithoutUploadedByUserInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    createdAt?: Date | string;
    asset: Prisma.AssetCreateNestedOneWithoutDocumentsInput;
};
export type AssetDocumentUncheckedCreateWithoutUploadedByUserInput = {
    id?: string;
    assetId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    createdAt?: Date | string;
};
export type AssetDocumentCreateOrConnectWithoutUploadedByUserInput = {
    where: Prisma.AssetDocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetDocumentCreateWithoutUploadedByUserInput, Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput>;
};
export type AssetDocumentCreateManyUploadedByUserInputEnvelope = {
    data: Prisma.AssetDocumentCreateManyUploadedByUserInput | Prisma.AssetDocumentCreateManyUploadedByUserInput[];
    skipDuplicates?: boolean;
};
export type AssetDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput = {
    where: Prisma.AssetDocumentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetDocumentUpdateWithoutUploadedByUserInput, Prisma.AssetDocumentUncheckedUpdateWithoutUploadedByUserInput>;
    create: Prisma.XOR<Prisma.AssetDocumentCreateWithoutUploadedByUserInput, Prisma.AssetDocumentUncheckedCreateWithoutUploadedByUserInput>;
};
export type AssetDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput = {
    where: Prisma.AssetDocumentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetDocumentUpdateWithoutUploadedByUserInput, Prisma.AssetDocumentUncheckedUpdateWithoutUploadedByUserInput>;
};
export type AssetDocumentUpdateManyWithWhereWithoutUploadedByUserInput = {
    where: Prisma.AssetDocumentScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetDocumentUpdateManyMutationInput, Prisma.AssetDocumentUncheckedUpdateManyWithoutUploadedByUserInput>;
};
export type AssetDocumentScalarWhereInput = {
    AND?: Prisma.AssetDocumentScalarWhereInput | Prisma.AssetDocumentScalarWhereInput[];
    OR?: Prisma.AssetDocumentScalarWhereInput[];
    NOT?: Prisma.AssetDocumentScalarWhereInput | Prisma.AssetDocumentScalarWhereInput[];
    id?: Prisma.UuidFilter<"AssetDocument"> | string;
    assetId?: Prisma.UuidFilter<"AssetDocument"> | string;
    documentType?: Prisma.StringFilter<"AssetDocument"> | string;
    documentName?: Prisma.StringFilter<"AssetDocument"> | string;
    storagePath?: Prisma.StringFilter<"AssetDocument"> | string;
    fileSize?: Prisma.BigIntNullableFilter<"AssetDocument"> | bigint | number | null;
    mimeType?: Prisma.StringNullableFilter<"AssetDocument"> | string | null;
    uploadedBy?: Prisma.UuidFilter<"AssetDocument"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"AssetDocument"> | Date | string;
    createdAt?: Prisma.DateTimeFilter<"AssetDocument"> | Date | string;
};
export type AssetDocumentCreateWithoutAssetInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    createdAt?: Date | string;
    uploadedByUser: Prisma.UserCreateNestedOneWithoutUploadedAssetDocumentsInput;
};
export type AssetDocumentUncheckedCreateWithoutAssetInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    createdAt?: Date | string;
};
export type AssetDocumentCreateOrConnectWithoutAssetInput = {
    where: Prisma.AssetDocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetDocumentCreateWithoutAssetInput, Prisma.AssetDocumentUncheckedCreateWithoutAssetInput>;
};
export type AssetDocumentCreateManyAssetInputEnvelope = {
    data: Prisma.AssetDocumentCreateManyAssetInput | Prisma.AssetDocumentCreateManyAssetInput[];
    skipDuplicates?: boolean;
};
export type AssetDocumentUpsertWithWhereUniqueWithoutAssetInput = {
    where: Prisma.AssetDocumentWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetDocumentUpdateWithoutAssetInput, Prisma.AssetDocumentUncheckedUpdateWithoutAssetInput>;
    create: Prisma.XOR<Prisma.AssetDocumentCreateWithoutAssetInput, Prisma.AssetDocumentUncheckedCreateWithoutAssetInput>;
};
export type AssetDocumentUpdateWithWhereUniqueWithoutAssetInput = {
    where: Prisma.AssetDocumentWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetDocumentUpdateWithoutAssetInput, Prisma.AssetDocumentUncheckedUpdateWithoutAssetInput>;
};
export type AssetDocumentUpdateManyWithWhereWithoutAssetInput = {
    where: Prisma.AssetDocumentScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetDocumentUpdateManyMutationInput, Prisma.AssetDocumentUncheckedUpdateManyWithoutAssetInput>;
};
export type AssetDocumentCreateManyUploadedByUserInput = {
    id?: string;
    assetId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    createdAt?: Date | string;
};
export type AssetDocumentUpdateWithoutUploadedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneRequiredWithoutDocumentsNestedInput;
};
export type AssetDocumentUncheckedUpdateWithoutUploadedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetDocumentUncheckedUpdateManyWithoutUploadedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetDocumentCreateManyAssetInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    createdAt?: Date | string;
};
export type AssetDocumentUpdateWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    uploadedByUser?: Prisma.UserUpdateOneRequiredWithoutUploadedAssetDocumentsNestedInput;
};
export type AssetDocumentUncheckedUpdateWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetDocumentUncheckedUpdateManyWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetDocumentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assetId?: boolean;
    documentType?: boolean;
    documentName?: boolean;
    storagePath?: boolean;
    fileSize?: boolean;
    mimeType?: boolean;
    uploadedBy?: boolean;
    uploadedAt?: boolean;
    createdAt?: boolean;
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["assetDocument"]>;
export type AssetDocumentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assetId?: boolean;
    documentType?: boolean;
    documentName?: boolean;
    storagePath?: boolean;
    fileSize?: boolean;
    mimeType?: boolean;
    uploadedBy?: boolean;
    uploadedAt?: boolean;
    createdAt?: boolean;
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["assetDocument"]>;
export type AssetDocumentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assetId?: boolean;
    documentType?: boolean;
    documentName?: boolean;
    storagePath?: boolean;
    fileSize?: boolean;
    mimeType?: boolean;
    uploadedBy?: boolean;
    uploadedAt?: boolean;
    createdAt?: boolean;
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["assetDocument"]>;
export type AssetDocumentSelectScalar = {
    id?: boolean;
    assetId?: boolean;
    documentType?: boolean;
    documentName?: boolean;
    storagePath?: boolean;
    fileSize?: boolean;
    mimeType?: boolean;
    uploadedBy?: boolean;
    uploadedAt?: boolean;
    createdAt?: boolean;
};
export type AssetDocumentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "assetId" | "documentType" | "documentName" | "storagePath" | "fileSize" | "mimeType" | "uploadedBy" | "uploadedAt" | "createdAt", ExtArgs["result"]["assetDocument"]>;
export type AssetDocumentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type AssetDocumentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type AssetDocumentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $AssetDocumentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AssetDocument";
    objects: {
        asset: Prisma.$AssetPayload<ExtArgs>;
        uploadedByUser: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        assetId: string;
        documentType: string;
        documentName: string;
        storagePath: string;
        fileSize: bigint | null;
        mimeType: string | null;
        uploadedBy: string;
        uploadedAt: Date;
        createdAt: Date;
    }, ExtArgs["result"]["assetDocument"]>;
    composites: {};
};
export type AssetDocumentGetPayload<S extends boolean | null | undefined | AssetDocumentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload, S>;
export type AssetDocumentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AssetDocumentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AssetDocumentCountAggregateInputType | true;
};
export interface AssetDocumentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AssetDocument'];
        meta: {
            name: 'AssetDocument';
        };
    };
    findUnique<T extends AssetDocumentFindUniqueArgs>(args: Prisma.SelectSubset<T, AssetDocumentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AssetDocumentClient<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AssetDocumentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AssetDocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetDocumentClient<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AssetDocumentFindFirstArgs>(args?: Prisma.SelectSubset<T, AssetDocumentFindFirstArgs<ExtArgs>>): Prisma.Prisma__AssetDocumentClient<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AssetDocumentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AssetDocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetDocumentClient<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AssetDocumentFindManyArgs>(args?: Prisma.SelectSubset<T, AssetDocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AssetDocumentCreateArgs>(args: Prisma.SelectSubset<T, AssetDocumentCreateArgs<ExtArgs>>): Prisma.Prisma__AssetDocumentClient<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AssetDocumentCreateManyArgs>(args?: Prisma.SelectSubset<T, AssetDocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AssetDocumentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AssetDocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AssetDocumentDeleteArgs>(args: Prisma.SelectSubset<T, AssetDocumentDeleteArgs<ExtArgs>>): Prisma.Prisma__AssetDocumentClient<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AssetDocumentUpdateArgs>(args: Prisma.SelectSubset<T, AssetDocumentUpdateArgs<ExtArgs>>): Prisma.Prisma__AssetDocumentClient<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AssetDocumentDeleteManyArgs>(args?: Prisma.SelectSubset<T, AssetDocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AssetDocumentUpdateManyArgs>(args: Prisma.SelectSubset<T, AssetDocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AssetDocumentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AssetDocumentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AssetDocumentUpsertArgs>(args: Prisma.SelectSubset<T, AssetDocumentUpsertArgs<ExtArgs>>): Prisma.Prisma__AssetDocumentClient<runtime.Types.Result.GetResult<Prisma.$AssetDocumentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AssetDocumentCountArgs>(args?: Prisma.Subset<T, AssetDocumentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AssetDocumentCountAggregateOutputType> : number>;
    aggregate<T extends AssetDocumentAggregateArgs>(args: Prisma.Subset<T, AssetDocumentAggregateArgs>): Prisma.PrismaPromise<GetAssetDocumentAggregateType<T>>;
    groupBy<T extends AssetDocumentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AssetDocumentGroupByArgs['orderBy'];
    } : {
        orderBy?: AssetDocumentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AssetDocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssetDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AssetDocumentFieldRefs;
}
export interface Prisma__AssetDocumentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    asset<T extends Prisma.AssetDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetDefaultArgs<ExtArgs>>): Prisma.Prisma__AssetClient<runtime.Types.Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    uploadedByUser<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AssetDocumentFieldRefs {
    readonly id: Prisma.FieldRef<"AssetDocument", 'String'>;
    readonly assetId: Prisma.FieldRef<"AssetDocument", 'String'>;
    readonly documentType: Prisma.FieldRef<"AssetDocument", 'String'>;
    readonly documentName: Prisma.FieldRef<"AssetDocument", 'String'>;
    readonly storagePath: Prisma.FieldRef<"AssetDocument", 'String'>;
    readonly fileSize: Prisma.FieldRef<"AssetDocument", 'BigInt'>;
    readonly mimeType: Prisma.FieldRef<"AssetDocument", 'String'>;
    readonly uploadedBy: Prisma.FieldRef<"AssetDocument", 'String'>;
    readonly uploadedAt: Prisma.FieldRef<"AssetDocument", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"AssetDocument", 'DateTime'>;
}
export type AssetDocumentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    where: Prisma.AssetDocumentWhereUniqueInput;
};
export type AssetDocumentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    where: Prisma.AssetDocumentWhereUniqueInput;
};
export type AssetDocumentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    where?: Prisma.AssetDocumentWhereInput;
    orderBy?: Prisma.AssetDocumentOrderByWithRelationInput | Prisma.AssetDocumentOrderByWithRelationInput[];
    cursor?: Prisma.AssetDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetDocumentScalarFieldEnum | Prisma.AssetDocumentScalarFieldEnum[];
};
export type AssetDocumentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    where?: Prisma.AssetDocumentWhereInput;
    orderBy?: Prisma.AssetDocumentOrderByWithRelationInput | Prisma.AssetDocumentOrderByWithRelationInput[];
    cursor?: Prisma.AssetDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetDocumentScalarFieldEnum | Prisma.AssetDocumentScalarFieldEnum[];
};
export type AssetDocumentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    where?: Prisma.AssetDocumentWhereInput;
    orderBy?: Prisma.AssetDocumentOrderByWithRelationInput | Prisma.AssetDocumentOrderByWithRelationInput[];
    cursor?: Prisma.AssetDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AssetDocumentScalarFieldEnum | Prisma.AssetDocumentScalarFieldEnum[];
};
export type AssetDocumentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetDocumentCreateInput, Prisma.AssetDocumentUncheckedCreateInput>;
};
export type AssetDocumentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AssetDocumentCreateManyInput | Prisma.AssetDocumentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetDocumentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    data: Prisma.AssetDocumentCreateManyInput | Prisma.AssetDocumentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AssetDocumentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AssetDocumentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetDocumentUpdateInput, Prisma.AssetDocumentUncheckedUpdateInput>;
    where: Prisma.AssetDocumentWhereUniqueInput;
};
export type AssetDocumentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AssetDocumentUpdateManyMutationInput, Prisma.AssetDocumentUncheckedUpdateManyInput>;
    where?: Prisma.AssetDocumentWhereInput;
    limit?: number;
};
export type AssetDocumentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetDocumentUpdateManyMutationInput, Prisma.AssetDocumentUncheckedUpdateManyInput>;
    where?: Prisma.AssetDocumentWhereInput;
    limit?: number;
    include?: Prisma.AssetDocumentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AssetDocumentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    where: Prisma.AssetDocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetDocumentCreateInput, Prisma.AssetDocumentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AssetDocumentUpdateInput, Prisma.AssetDocumentUncheckedUpdateInput>;
};
export type AssetDocumentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
    where: Prisma.AssetDocumentWhereUniqueInput;
};
export type AssetDocumentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetDocumentWhereInput;
    limit?: number;
};
export type AssetDocumentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetDocumentSelect<ExtArgs> | null;
    omit?: Prisma.AssetDocumentOmit<ExtArgs> | null;
    include?: Prisma.AssetDocumentInclude<ExtArgs> | null;
};
