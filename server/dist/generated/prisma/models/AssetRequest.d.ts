import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AssetRequestModel = runtime.Types.Result.DefaultSelection<Prisma.$AssetRequestPayload>;
export type AggregateAssetRequest = {
    _count: AssetRequestCountAggregateOutputType | null;
    _min: AssetRequestMinAggregateOutputType | null;
    _max: AssetRequestMaxAggregateOutputType | null;
};
export type AssetRequestMinAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    requestType: $Enums.AssetRequestType | null;
    assetId: string | null;
    categoryId: string | null;
    reason: string | null;
    urgency: $Enums.Priority | null;
    status: $Enums.AssetRequestStatus | null;
    requestedAt: Date | null;
    reviewedBy: string | null;
    reviewedAt: Date | null;
    reviewComments: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetRequestMaxAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    requestType: $Enums.AssetRequestType | null;
    assetId: string | null;
    categoryId: string | null;
    reason: string | null;
    urgency: $Enums.Priority | null;
    status: $Enums.AssetRequestStatus | null;
    requestedAt: Date | null;
    reviewedBy: string | null;
    reviewedAt: Date | null;
    reviewComments: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetRequestCountAggregateOutputType = {
    id: number;
    employeeId: number;
    requestType: number;
    assetId: number;
    categoryId: number;
    reason: number;
    urgency: number;
    status: number;
    requestedAt: number;
    reviewedBy: number;
    reviewedAt: number;
    reviewComments: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AssetRequestMinAggregateInputType = {
    id?: true;
    employeeId?: true;
    requestType?: true;
    assetId?: true;
    categoryId?: true;
    reason?: true;
    urgency?: true;
    status?: true;
    requestedAt?: true;
    reviewedBy?: true;
    reviewedAt?: true;
    reviewComments?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetRequestMaxAggregateInputType = {
    id?: true;
    employeeId?: true;
    requestType?: true;
    assetId?: true;
    categoryId?: true;
    reason?: true;
    urgency?: true;
    status?: true;
    requestedAt?: true;
    reviewedBy?: true;
    reviewedAt?: true;
    reviewComments?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetRequestCountAggregateInputType = {
    id?: true;
    employeeId?: true;
    requestType?: true;
    assetId?: true;
    categoryId?: true;
    reason?: true;
    urgency?: true;
    status?: true;
    requestedAt?: true;
    reviewedBy?: true;
    reviewedAt?: true;
    reviewComments?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AssetRequestAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetRequestWhereInput;
    orderBy?: Prisma.AssetRequestOrderByWithRelationInput | Prisma.AssetRequestOrderByWithRelationInput[];
    cursor?: Prisma.AssetRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AssetRequestCountAggregateInputType;
    _min?: AssetRequestMinAggregateInputType;
    _max?: AssetRequestMaxAggregateInputType;
};
export type GetAssetRequestAggregateType<T extends AssetRequestAggregateArgs> = {
    [P in keyof T & keyof AggregateAssetRequest]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAssetRequest[P]> : Prisma.GetScalarType<T[P], AggregateAssetRequest[P]>;
};
export type AssetRequestGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetRequestWhereInput;
    orderBy?: Prisma.AssetRequestOrderByWithAggregationInput | Prisma.AssetRequestOrderByWithAggregationInput[];
    by: Prisma.AssetRequestScalarFieldEnum[] | Prisma.AssetRequestScalarFieldEnum;
    having?: Prisma.AssetRequestScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AssetRequestCountAggregateInputType | true;
    _min?: AssetRequestMinAggregateInputType;
    _max?: AssetRequestMaxAggregateInputType;
};
export type AssetRequestGroupByOutputType = {
    id: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    assetId: string | null;
    categoryId: string | null;
    reason: string;
    urgency: $Enums.Priority;
    status: $Enums.AssetRequestStatus;
    requestedAt: Date;
    reviewedBy: string | null;
    reviewedAt: Date | null;
    reviewComments: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: AssetRequestCountAggregateOutputType | null;
    _min: AssetRequestMinAggregateOutputType | null;
    _max: AssetRequestMaxAggregateOutputType | null;
};
export type GetAssetRequestGroupByPayload<T extends AssetRequestGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AssetRequestGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AssetRequestGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AssetRequestGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AssetRequestGroupByOutputType[P]>;
}>>;
export type AssetRequestWhereInput = {
    AND?: Prisma.AssetRequestWhereInput | Prisma.AssetRequestWhereInput[];
    OR?: Prisma.AssetRequestWhereInput[];
    NOT?: Prisma.AssetRequestWhereInput | Prisma.AssetRequestWhereInput[];
    id?: Prisma.UuidFilter<"AssetRequest"> | string;
    employeeId?: Prisma.UuidFilter<"AssetRequest"> | string;
    requestType?: Prisma.EnumAssetRequestTypeFilter<"AssetRequest"> | $Enums.AssetRequestType;
    assetId?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    categoryId?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    reason?: Prisma.StringFilter<"AssetRequest"> | string;
    urgency?: Prisma.EnumPriorityFilter<"AssetRequest"> | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFilter<"AssetRequest"> | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
    reviewedBy?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    reviewedAt?: Prisma.DateTimeNullableFilter<"AssetRequest"> | Date | string | null;
    reviewComments?: Prisma.StringNullableFilter<"AssetRequest"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    asset?: Prisma.XOR<Prisma.AssetNullableScalarRelationFilter, Prisma.AssetWhereInput> | null;
    category?: Prisma.XOR<Prisma.AssetCategoryNullableScalarRelationFilter, Prisma.AssetCategoryWhereInput> | null;
    reviewedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    resultingMaintenance?: Prisma.XOR<Prisma.AssetMaintenanceNullableScalarRelationFilter, Prisma.AssetMaintenanceWhereInput> | null;
};
export type AssetRequestOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    assetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    categoryId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    urgency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewComments?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
    asset?: Prisma.AssetOrderByWithRelationInput;
    category?: Prisma.AssetCategoryOrderByWithRelationInput;
    reviewedByUser?: Prisma.UserOrderByWithRelationInput;
    resultingMaintenance?: Prisma.AssetMaintenanceOrderByWithRelationInput;
};
export type AssetRequestWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AssetRequestWhereInput | Prisma.AssetRequestWhereInput[];
    OR?: Prisma.AssetRequestWhereInput[];
    NOT?: Prisma.AssetRequestWhereInput | Prisma.AssetRequestWhereInput[];
    employeeId?: Prisma.UuidFilter<"AssetRequest"> | string;
    requestType?: Prisma.EnumAssetRequestTypeFilter<"AssetRequest"> | $Enums.AssetRequestType;
    assetId?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    categoryId?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    reason?: Prisma.StringFilter<"AssetRequest"> | string;
    urgency?: Prisma.EnumPriorityFilter<"AssetRequest"> | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFilter<"AssetRequest"> | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
    reviewedBy?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    reviewedAt?: Prisma.DateTimeNullableFilter<"AssetRequest"> | Date | string | null;
    reviewComments?: Prisma.StringNullableFilter<"AssetRequest"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    asset?: Prisma.XOR<Prisma.AssetNullableScalarRelationFilter, Prisma.AssetWhereInput> | null;
    category?: Prisma.XOR<Prisma.AssetCategoryNullableScalarRelationFilter, Prisma.AssetCategoryWhereInput> | null;
    reviewedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    resultingMaintenance?: Prisma.XOR<Prisma.AssetMaintenanceNullableScalarRelationFilter, Prisma.AssetMaintenanceWhereInput> | null;
}, "id">;
export type AssetRequestOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    assetId?: Prisma.SortOrderInput | Prisma.SortOrder;
    categoryId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    urgency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    reviewComments?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AssetRequestCountOrderByAggregateInput;
    _max?: Prisma.AssetRequestMaxOrderByAggregateInput;
    _min?: Prisma.AssetRequestMinOrderByAggregateInput;
};
export type AssetRequestScalarWhereWithAggregatesInput = {
    AND?: Prisma.AssetRequestScalarWhereWithAggregatesInput | Prisma.AssetRequestScalarWhereWithAggregatesInput[];
    OR?: Prisma.AssetRequestScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AssetRequestScalarWhereWithAggregatesInput | Prisma.AssetRequestScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AssetRequest"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"AssetRequest"> | string;
    requestType?: Prisma.EnumAssetRequestTypeWithAggregatesFilter<"AssetRequest"> | $Enums.AssetRequestType;
    assetId?: Prisma.UuidNullableWithAggregatesFilter<"AssetRequest"> | string | null;
    categoryId?: Prisma.UuidNullableWithAggregatesFilter<"AssetRequest"> | string | null;
    reason?: Prisma.StringWithAggregatesFilter<"AssetRequest"> | string;
    urgency?: Prisma.EnumPriorityWithAggregatesFilter<"AssetRequest"> | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusWithAggregatesFilter<"AssetRequest"> | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeWithAggregatesFilter<"AssetRequest"> | Date | string;
    reviewedBy?: Prisma.UuidNullableWithAggregatesFilter<"AssetRequest"> | string | null;
    reviewedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"AssetRequest"> | Date | string | null;
    reviewComments?: Prisma.StringNullableWithAggregatesFilter<"AssetRequest"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AssetRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AssetRequest"> | Date | string;
};
export type AssetRequestCreateInput = {
    id?: string;
    requestType: $Enums.AssetRequestType;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAssetRequestsInput;
    asset?: Prisma.AssetCreateNestedOneWithoutRequestsInput;
    category?: Prisma.AssetCategoryCreateNestedOneWithoutRequestsInput;
    reviewedByUser?: Prisma.UserCreateNestedOneWithoutReviewedAssetRequestsInput;
    resultingMaintenance?: Prisma.AssetMaintenanceCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestUncheckedCreateInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAssetRequestsNestedInput;
    asset?: Prisma.AssetUpdateOneWithoutRequestsNestedInput;
    category?: Prisma.AssetCategoryUpdateOneWithoutRequestsNestedInput;
    reviewedByUser?: Prisma.UserUpdateOneWithoutReviewedAssetRequestsNestedInput;
    resultingMaintenance?: Prisma.AssetMaintenanceUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestCreateManyInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetRequestUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetRequestUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetRequestListRelationFilter = {
    every?: Prisma.AssetRequestWhereInput;
    some?: Prisma.AssetRequestWhereInput;
    none?: Prisma.AssetRequestWhereInput;
};
export type AssetRequestOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AssetRequestNullableScalarRelationFilter = {
    is?: Prisma.AssetRequestWhereInput | null;
    isNot?: Prisma.AssetRequestWhereInput | null;
};
export type AssetRequestCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    urgency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
    reviewComments?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetRequestMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    urgency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
    reviewComments?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetRequestMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    requestType?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    categoryId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    urgency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    requestedAt?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrder;
    reviewedAt?: Prisma.SortOrder;
    reviewComments?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetRequestCreateNestedManyWithoutReviewedByUserInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutReviewedByUserInput, Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput> | Prisma.AssetRequestCreateWithoutReviewedByUserInput[] | Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutReviewedByUserInput | Prisma.AssetRequestCreateOrConnectWithoutReviewedByUserInput[];
    createMany?: Prisma.AssetRequestCreateManyReviewedByUserInputEnvelope;
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
};
export type AssetRequestUncheckedCreateNestedManyWithoutReviewedByUserInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutReviewedByUserInput, Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput> | Prisma.AssetRequestCreateWithoutReviewedByUserInput[] | Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutReviewedByUserInput | Prisma.AssetRequestCreateOrConnectWithoutReviewedByUserInput[];
    createMany?: Prisma.AssetRequestCreateManyReviewedByUserInputEnvelope;
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
};
export type AssetRequestUpdateManyWithoutReviewedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutReviewedByUserInput, Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput> | Prisma.AssetRequestCreateWithoutReviewedByUserInput[] | Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutReviewedByUserInput | Prisma.AssetRequestCreateOrConnectWithoutReviewedByUserInput[];
    upsert?: Prisma.AssetRequestUpsertWithWhereUniqueWithoutReviewedByUserInput | Prisma.AssetRequestUpsertWithWhereUniqueWithoutReviewedByUserInput[];
    createMany?: Prisma.AssetRequestCreateManyReviewedByUserInputEnvelope;
    set?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    disconnect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    delete?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    update?: Prisma.AssetRequestUpdateWithWhereUniqueWithoutReviewedByUserInput | Prisma.AssetRequestUpdateWithWhereUniqueWithoutReviewedByUserInput[];
    updateMany?: Prisma.AssetRequestUpdateManyWithWhereWithoutReviewedByUserInput | Prisma.AssetRequestUpdateManyWithWhereWithoutReviewedByUserInput[];
    deleteMany?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
};
export type AssetRequestUncheckedUpdateManyWithoutReviewedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutReviewedByUserInput, Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput> | Prisma.AssetRequestCreateWithoutReviewedByUserInput[] | Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutReviewedByUserInput | Prisma.AssetRequestCreateOrConnectWithoutReviewedByUserInput[];
    upsert?: Prisma.AssetRequestUpsertWithWhereUniqueWithoutReviewedByUserInput | Prisma.AssetRequestUpsertWithWhereUniqueWithoutReviewedByUserInput[];
    createMany?: Prisma.AssetRequestCreateManyReviewedByUserInputEnvelope;
    set?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    disconnect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    delete?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    update?: Prisma.AssetRequestUpdateWithWhereUniqueWithoutReviewedByUserInput | Prisma.AssetRequestUpdateWithWhereUniqueWithoutReviewedByUserInput[];
    updateMany?: Prisma.AssetRequestUpdateManyWithWhereWithoutReviewedByUserInput | Prisma.AssetRequestUpdateManyWithWhereWithoutReviewedByUserInput[];
    deleteMany?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
};
export type AssetRequestCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutEmployeeInput, Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput> | Prisma.AssetRequestCreateWithoutEmployeeInput[] | Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutEmployeeInput | Prisma.AssetRequestCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.AssetRequestCreateManyEmployeeInputEnvelope;
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
};
export type AssetRequestUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutEmployeeInput, Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput> | Prisma.AssetRequestCreateWithoutEmployeeInput[] | Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutEmployeeInput | Prisma.AssetRequestCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.AssetRequestCreateManyEmployeeInputEnvelope;
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
};
export type AssetRequestUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutEmployeeInput, Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput> | Prisma.AssetRequestCreateWithoutEmployeeInput[] | Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutEmployeeInput | Prisma.AssetRequestCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.AssetRequestUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.AssetRequestUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.AssetRequestCreateManyEmployeeInputEnvelope;
    set?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    disconnect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    delete?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    update?: Prisma.AssetRequestUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.AssetRequestUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.AssetRequestUpdateManyWithWhereWithoutEmployeeInput | Prisma.AssetRequestUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
};
export type AssetRequestUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutEmployeeInput, Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput> | Prisma.AssetRequestCreateWithoutEmployeeInput[] | Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutEmployeeInput | Prisma.AssetRequestCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.AssetRequestUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.AssetRequestUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.AssetRequestCreateManyEmployeeInputEnvelope;
    set?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    disconnect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    delete?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    update?: Prisma.AssetRequestUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.AssetRequestUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.AssetRequestUpdateManyWithWhereWithoutEmployeeInput | Prisma.AssetRequestUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
};
export type AssetRequestCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutCategoryInput, Prisma.AssetRequestUncheckedCreateWithoutCategoryInput> | Prisma.AssetRequestCreateWithoutCategoryInput[] | Prisma.AssetRequestUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutCategoryInput | Prisma.AssetRequestCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.AssetRequestCreateManyCategoryInputEnvelope;
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
};
export type AssetRequestUncheckedCreateNestedManyWithoutCategoryInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutCategoryInput, Prisma.AssetRequestUncheckedCreateWithoutCategoryInput> | Prisma.AssetRequestCreateWithoutCategoryInput[] | Prisma.AssetRequestUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutCategoryInput | Prisma.AssetRequestCreateOrConnectWithoutCategoryInput[];
    createMany?: Prisma.AssetRequestCreateManyCategoryInputEnvelope;
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
};
export type AssetRequestUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutCategoryInput, Prisma.AssetRequestUncheckedCreateWithoutCategoryInput> | Prisma.AssetRequestCreateWithoutCategoryInput[] | Prisma.AssetRequestUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutCategoryInput | Prisma.AssetRequestCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.AssetRequestUpsertWithWhereUniqueWithoutCategoryInput | Prisma.AssetRequestUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.AssetRequestCreateManyCategoryInputEnvelope;
    set?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    disconnect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    delete?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    update?: Prisma.AssetRequestUpdateWithWhereUniqueWithoutCategoryInput | Prisma.AssetRequestUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.AssetRequestUpdateManyWithWhereWithoutCategoryInput | Prisma.AssetRequestUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
};
export type AssetRequestUncheckedUpdateManyWithoutCategoryNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutCategoryInput, Prisma.AssetRequestUncheckedCreateWithoutCategoryInput> | Prisma.AssetRequestCreateWithoutCategoryInput[] | Prisma.AssetRequestUncheckedCreateWithoutCategoryInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutCategoryInput | Prisma.AssetRequestCreateOrConnectWithoutCategoryInput[];
    upsert?: Prisma.AssetRequestUpsertWithWhereUniqueWithoutCategoryInput | Prisma.AssetRequestUpsertWithWhereUniqueWithoutCategoryInput[];
    createMany?: Prisma.AssetRequestCreateManyCategoryInputEnvelope;
    set?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    disconnect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    delete?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    update?: Prisma.AssetRequestUpdateWithWhereUniqueWithoutCategoryInput | Prisma.AssetRequestUpdateWithWhereUniqueWithoutCategoryInput[];
    updateMany?: Prisma.AssetRequestUpdateManyWithWhereWithoutCategoryInput | Prisma.AssetRequestUpdateManyWithWhereWithoutCategoryInput[];
    deleteMany?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
};
export type AssetRequestCreateNestedManyWithoutAssetInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutAssetInput, Prisma.AssetRequestUncheckedCreateWithoutAssetInput> | Prisma.AssetRequestCreateWithoutAssetInput[] | Prisma.AssetRequestUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutAssetInput | Prisma.AssetRequestCreateOrConnectWithoutAssetInput[];
    createMany?: Prisma.AssetRequestCreateManyAssetInputEnvelope;
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
};
export type AssetRequestUncheckedCreateNestedManyWithoutAssetInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutAssetInput, Prisma.AssetRequestUncheckedCreateWithoutAssetInput> | Prisma.AssetRequestCreateWithoutAssetInput[] | Prisma.AssetRequestUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutAssetInput | Prisma.AssetRequestCreateOrConnectWithoutAssetInput[];
    createMany?: Prisma.AssetRequestCreateManyAssetInputEnvelope;
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
};
export type AssetRequestUpdateManyWithoutAssetNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutAssetInput, Prisma.AssetRequestUncheckedCreateWithoutAssetInput> | Prisma.AssetRequestCreateWithoutAssetInput[] | Prisma.AssetRequestUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutAssetInput | Prisma.AssetRequestCreateOrConnectWithoutAssetInput[];
    upsert?: Prisma.AssetRequestUpsertWithWhereUniqueWithoutAssetInput | Prisma.AssetRequestUpsertWithWhereUniqueWithoutAssetInput[];
    createMany?: Prisma.AssetRequestCreateManyAssetInputEnvelope;
    set?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    disconnect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    delete?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    update?: Prisma.AssetRequestUpdateWithWhereUniqueWithoutAssetInput | Prisma.AssetRequestUpdateWithWhereUniqueWithoutAssetInput[];
    updateMany?: Prisma.AssetRequestUpdateManyWithWhereWithoutAssetInput | Prisma.AssetRequestUpdateManyWithWhereWithoutAssetInput[];
    deleteMany?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
};
export type AssetRequestUncheckedUpdateManyWithoutAssetNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutAssetInput, Prisma.AssetRequestUncheckedCreateWithoutAssetInput> | Prisma.AssetRequestCreateWithoutAssetInput[] | Prisma.AssetRequestUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutAssetInput | Prisma.AssetRequestCreateOrConnectWithoutAssetInput[];
    upsert?: Prisma.AssetRequestUpsertWithWhereUniqueWithoutAssetInput | Prisma.AssetRequestUpsertWithWhereUniqueWithoutAssetInput[];
    createMany?: Prisma.AssetRequestCreateManyAssetInputEnvelope;
    set?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    disconnect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    delete?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    connect?: Prisma.AssetRequestWhereUniqueInput | Prisma.AssetRequestWhereUniqueInput[];
    update?: Prisma.AssetRequestUpdateWithWhereUniqueWithoutAssetInput | Prisma.AssetRequestUpdateWithWhereUniqueWithoutAssetInput[];
    updateMany?: Prisma.AssetRequestUpdateManyWithWhereWithoutAssetInput | Prisma.AssetRequestUpdateManyWithWhereWithoutAssetInput[];
    deleteMany?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
};
export type AssetRequestCreateNestedOneWithoutResultingMaintenanceInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutResultingMaintenanceInput, Prisma.AssetRequestUncheckedCreateWithoutResultingMaintenanceInput>;
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutResultingMaintenanceInput;
    connect?: Prisma.AssetRequestWhereUniqueInput;
};
export type AssetRequestUpdateOneWithoutResultingMaintenanceNestedInput = {
    create?: Prisma.XOR<Prisma.AssetRequestCreateWithoutResultingMaintenanceInput, Prisma.AssetRequestUncheckedCreateWithoutResultingMaintenanceInput>;
    connectOrCreate?: Prisma.AssetRequestCreateOrConnectWithoutResultingMaintenanceInput;
    upsert?: Prisma.AssetRequestUpsertWithoutResultingMaintenanceInput;
    disconnect?: Prisma.AssetRequestWhereInput | boolean;
    delete?: Prisma.AssetRequestWhereInput | boolean;
    connect?: Prisma.AssetRequestWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetRequestUpdateToOneWithWhereWithoutResultingMaintenanceInput, Prisma.AssetRequestUpdateWithoutResultingMaintenanceInput>, Prisma.AssetRequestUncheckedUpdateWithoutResultingMaintenanceInput>;
};
export type EnumAssetRequestTypeFieldUpdateOperationsInput = {
    set?: $Enums.AssetRequestType;
};
export type EnumAssetRequestStatusFieldUpdateOperationsInput = {
    set?: $Enums.AssetRequestStatus;
};
export type AssetRequestCreateWithoutReviewedByUserInput = {
    id?: string;
    requestType: $Enums.AssetRequestType;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAssetRequestsInput;
    asset?: Prisma.AssetCreateNestedOneWithoutRequestsInput;
    category?: Prisma.AssetCategoryCreateNestedOneWithoutRequestsInput;
    resultingMaintenance?: Prisma.AssetMaintenanceCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestUncheckedCreateWithoutReviewedByUserInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestCreateOrConnectWithoutReviewedByUserInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutReviewedByUserInput, Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput>;
};
export type AssetRequestCreateManyReviewedByUserInputEnvelope = {
    data: Prisma.AssetRequestCreateManyReviewedByUserInput | Prisma.AssetRequestCreateManyReviewedByUserInput[];
    skipDuplicates?: boolean;
};
export type AssetRequestUpsertWithWhereUniqueWithoutReviewedByUserInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetRequestUpdateWithoutReviewedByUserInput, Prisma.AssetRequestUncheckedUpdateWithoutReviewedByUserInput>;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutReviewedByUserInput, Prisma.AssetRequestUncheckedCreateWithoutReviewedByUserInput>;
};
export type AssetRequestUpdateWithWhereUniqueWithoutReviewedByUserInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateWithoutReviewedByUserInput, Prisma.AssetRequestUncheckedUpdateWithoutReviewedByUserInput>;
};
export type AssetRequestUpdateManyWithWhereWithoutReviewedByUserInput = {
    where: Prisma.AssetRequestScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateManyMutationInput, Prisma.AssetRequestUncheckedUpdateManyWithoutReviewedByUserInput>;
};
export type AssetRequestScalarWhereInput = {
    AND?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
    OR?: Prisma.AssetRequestScalarWhereInput[];
    NOT?: Prisma.AssetRequestScalarWhereInput | Prisma.AssetRequestScalarWhereInput[];
    id?: Prisma.UuidFilter<"AssetRequest"> | string;
    employeeId?: Prisma.UuidFilter<"AssetRequest"> | string;
    requestType?: Prisma.EnumAssetRequestTypeFilter<"AssetRequest"> | $Enums.AssetRequestType;
    assetId?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    categoryId?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    reason?: Prisma.StringFilter<"AssetRequest"> | string;
    urgency?: Prisma.EnumPriorityFilter<"AssetRequest"> | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFilter<"AssetRequest"> | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
    reviewedBy?: Prisma.UuidNullableFilter<"AssetRequest"> | string | null;
    reviewedAt?: Prisma.DateTimeNullableFilter<"AssetRequest"> | Date | string | null;
    reviewComments?: Prisma.StringNullableFilter<"AssetRequest"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetRequest"> | Date | string;
};
export type AssetRequestCreateWithoutEmployeeInput = {
    id?: string;
    requestType: $Enums.AssetRequestType;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    asset?: Prisma.AssetCreateNestedOneWithoutRequestsInput;
    category?: Prisma.AssetCategoryCreateNestedOneWithoutRequestsInput;
    reviewedByUser?: Prisma.UserCreateNestedOneWithoutReviewedAssetRequestsInput;
    resultingMaintenance?: Prisma.AssetMaintenanceCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutEmployeeInput, Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput>;
};
export type AssetRequestCreateManyEmployeeInputEnvelope = {
    data: Prisma.AssetRequestCreateManyEmployeeInput | Prisma.AssetRequestCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type AssetRequestUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetRequestUpdateWithoutEmployeeInput, Prisma.AssetRequestUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutEmployeeInput, Prisma.AssetRequestUncheckedCreateWithoutEmployeeInput>;
};
export type AssetRequestUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateWithoutEmployeeInput, Prisma.AssetRequestUncheckedUpdateWithoutEmployeeInput>;
};
export type AssetRequestUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.AssetRequestScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateManyMutationInput, Prisma.AssetRequestUncheckedUpdateManyWithoutEmployeeInput>;
};
export type AssetRequestCreateWithoutCategoryInput = {
    id?: string;
    requestType: $Enums.AssetRequestType;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAssetRequestsInput;
    asset?: Prisma.AssetCreateNestedOneWithoutRequestsInput;
    reviewedByUser?: Prisma.UserCreateNestedOneWithoutReviewedAssetRequestsInput;
    resultingMaintenance?: Prisma.AssetMaintenanceCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestUncheckedCreateWithoutCategoryInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestCreateOrConnectWithoutCategoryInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutCategoryInput, Prisma.AssetRequestUncheckedCreateWithoutCategoryInput>;
};
export type AssetRequestCreateManyCategoryInputEnvelope = {
    data: Prisma.AssetRequestCreateManyCategoryInput | Prisma.AssetRequestCreateManyCategoryInput[];
    skipDuplicates?: boolean;
};
export type AssetRequestUpsertWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetRequestUpdateWithoutCategoryInput, Prisma.AssetRequestUncheckedUpdateWithoutCategoryInput>;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutCategoryInput, Prisma.AssetRequestUncheckedCreateWithoutCategoryInput>;
};
export type AssetRequestUpdateWithWhereUniqueWithoutCategoryInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateWithoutCategoryInput, Prisma.AssetRequestUncheckedUpdateWithoutCategoryInput>;
};
export type AssetRequestUpdateManyWithWhereWithoutCategoryInput = {
    where: Prisma.AssetRequestScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateManyMutationInput, Prisma.AssetRequestUncheckedUpdateManyWithoutCategoryInput>;
};
export type AssetRequestCreateWithoutAssetInput = {
    id?: string;
    requestType: $Enums.AssetRequestType;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAssetRequestsInput;
    category?: Prisma.AssetCategoryCreateNestedOneWithoutRequestsInput;
    reviewedByUser?: Prisma.UserCreateNestedOneWithoutReviewedAssetRequestsInput;
    resultingMaintenance?: Prisma.AssetMaintenanceCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestUncheckedCreateWithoutAssetInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedCreateNestedOneWithoutOriginRequestInput;
};
export type AssetRequestCreateOrConnectWithoutAssetInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutAssetInput, Prisma.AssetRequestUncheckedCreateWithoutAssetInput>;
};
export type AssetRequestCreateManyAssetInputEnvelope = {
    data: Prisma.AssetRequestCreateManyAssetInput | Prisma.AssetRequestCreateManyAssetInput[];
    skipDuplicates?: boolean;
};
export type AssetRequestUpsertWithWhereUniqueWithoutAssetInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetRequestUpdateWithoutAssetInput, Prisma.AssetRequestUncheckedUpdateWithoutAssetInput>;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutAssetInput, Prisma.AssetRequestUncheckedCreateWithoutAssetInput>;
};
export type AssetRequestUpdateWithWhereUniqueWithoutAssetInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateWithoutAssetInput, Prisma.AssetRequestUncheckedUpdateWithoutAssetInput>;
};
export type AssetRequestUpdateManyWithWhereWithoutAssetInput = {
    where: Prisma.AssetRequestScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateManyMutationInput, Prisma.AssetRequestUncheckedUpdateManyWithoutAssetInput>;
};
export type AssetRequestCreateWithoutResultingMaintenanceInput = {
    id?: string;
    requestType: $Enums.AssetRequestType;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAssetRequestsInput;
    asset?: Prisma.AssetCreateNestedOneWithoutRequestsInput;
    category?: Prisma.AssetCategoryCreateNestedOneWithoutRequestsInput;
    reviewedByUser?: Prisma.UserCreateNestedOneWithoutReviewedAssetRequestsInput;
};
export type AssetRequestUncheckedCreateWithoutResultingMaintenanceInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetRequestCreateOrConnectWithoutResultingMaintenanceInput = {
    where: Prisma.AssetRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutResultingMaintenanceInput, Prisma.AssetRequestUncheckedCreateWithoutResultingMaintenanceInput>;
};
export type AssetRequestUpsertWithoutResultingMaintenanceInput = {
    update: Prisma.XOR<Prisma.AssetRequestUpdateWithoutResultingMaintenanceInput, Prisma.AssetRequestUncheckedUpdateWithoutResultingMaintenanceInput>;
    create: Prisma.XOR<Prisma.AssetRequestCreateWithoutResultingMaintenanceInput, Prisma.AssetRequestUncheckedCreateWithoutResultingMaintenanceInput>;
    where?: Prisma.AssetRequestWhereInput;
};
export type AssetRequestUpdateToOneWithWhereWithoutResultingMaintenanceInput = {
    where?: Prisma.AssetRequestWhereInput;
    data: Prisma.XOR<Prisma.AssetRequestUpdateWithoutResultingMaintenanceInput, Prisma.AssetRequestUncheckedUpdateWithoutResultingMaintenanceInput>;
};
export type AssetRequestUpdateWithoutResultingMaintenanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAssetRequestsNestedInput;
    asset?: Prisma.AssetUpdateOneWithoutRequestsNestedInput;
    category?: Prisma.AssetCategoryUpdateOneWithoutRequestsNestedInput;
    reviewedByUser?: Prisma.UserUpdateOneWithoutReviewedAssetRequestsNestedInput;
};
export type AssetRequestUncheckedUpdateWithoutResultingMaintenanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetRequestCreateManyReviewedByUserInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetRequestUpdateWithoutReviewedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAssetRequestsNestedInput;
    asset?: Prisma.AssetUpdateOneWithoutRequestsNestedInput;
    category?: Prisma.AssetCategoryUpdateOneWithoutRequestsNestedInput;
    resultingMaintenance?: Prisma.AssetMaintenanceUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateWithoutReviewedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateManyWithoutReviewedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetRequestCreateManyEmployeeInput = {
    id?: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetRequestUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneWithoutRequestsNestedInput;
    category?: Prisma.AssetCategoryUpdateOneWithoutRequestsNestedInput;
    reviewedByUser?: Prisma.UserUpdateOneWithoutReviewedAssetRequestsNestedInput;
    resultingMaintenance?: Prisma.AssetMaintenanceUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetRequestCreateManyCategoryInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    assetId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetRequestUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAssetRequestsNestedInput;
    asset?: Prisma.AssetUpdateOneWithoutRequestsNestedInput;
    reviewedByUser?: Prisma.UserUpdateOneWithoutReviewedAssetRequestsNestedInput;
    resultingMaintenance?: Prisma.AssetMaintenanceUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateManyWithoutCategoryInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    assetId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetRequestCreateManyAssetInput = {
    id?: string;
    employeeId: string;
    requestType: $Enums.AssetRequestType;
    categoryId?: string | null;
    reason: string;
    urgency?: $Enums.Priority;
    status?: $Enums.AssetRequestStatus;
    requestedAt: Date | string;
    reviewedBy?: string | null;
    reviewedAt?: Date | string | null;
    reviewComments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetRequestUpdateWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAssetRequestsNestedInput;
    category?: Prisma.AssetCategoryUpdateOneWithoutRequestsNestedInput;
    reviewedByUser?: Prisma.UserUpdateOneWithoutReviewedAssetRequestsNestedInput;
    resultingMaintenance?: Prisma.AssetMaintenanceUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resultingMaintenance?: Prisma.AssetMaintenanceUncheckedUpdateOneWithoutOriginRequestNestedInput;
};
export type AssetRequestUncheckedUpdateManyWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    requestType?: Prisma.EnumAssetRequestTypeFieldUpdateOperationsInput | $Enums.AssetRequestType;
    categoryId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.StringFieldUpdateOperationsInput | string;
    urgency?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    status?: Prisma.EnumAssetRequestStatusFieldUpdateOperationsInput | $Enums.AssetRequestStatus;
    requestedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    reviewedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reviewedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    reviewComments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetRequestSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    requestType?: boolean;
    assetId?: boolean;
    categoryId?: boolean;
    reason?: boolean;
    urgency?: boolean;
    status?: boolean;
    requestedAt?: boolean;
    reviewedBy?: boolean;
    reviewedAt?: boolean;
    reviewComments?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    asset?: boolean | Prisma.AssetRequest$assetArgs<ExtArgs>;
    category?: boolean | Prisma.AssetRequest$categoryArgs<ExtArgs>;
    reviewedByUser?: boolean | Prisma.AssetRequest$reviewedByUserArgs<ExtArgs>;
    resultingMaintenance?: boolean | Prisma.AssetRequest$resultingMaintenanceArgs<ExtArgs>;
}, ExtArgs["result"]["assetRequest"]>;
export type AssetRequestSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    requestType?: boolean;
    assetId?: boolean;
    categoryId?: boolean;
    reason?: boolean;
    urgency?: boolean;
    status?: boolean;
    requestedAt?: boolean;
    reviewedBy?: boolean;
    reviewedAt?: boolean;
    reviewComments?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    asset?: boolean | Prisma.AssetRequest$assetArgs<ExtArgs>;
    category?: boolean | Prisma.AssetRequest$categoryArgs<ExtArgs>;
    reviewedByUser?: boolean | Prisma.AssetRequest$reviewedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["assetRequest"]>;
export type AssetRequestSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    requestType?: boolean;
    assetId?: boolean;
    categoryId?: boolean;
    reason?: boolean;
    urgency?: boolean;
    status?: boolean;
    requestedAt?: boolean;
    reviewedBy?: boolean;
    reviewedAt?: boolean;
    reviewComments?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    asset?: boolean | Prisma.AssetRequest$assetArgs<ExtArgs>;
    category?: boolean | Prisma.AssetRequest$categoryArgs<ExtArgs>;
    reviewedByUser?: boolean | Prisma.AssetRequest$reviewedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["assetRequest"]>;
export type AssetRequestSelectScalar = {
    id?: boolean;
    employeeId?: boolean;
    requestType?: boolean;
    assetId?: boolean;
    categoryId?: boolean;
    reason?: boolean;
    urgency?: boolean;
    status?: boolean;
    requestedAt?: boolean;
    reviewedBy?: boolean;
    reviewedAt?: boolean;
    reviewComments?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AssetRequestOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeId" | "requestType" | "assetId" | "categoryId" | "reason" | "urgency" | "status" | "requestedAt" | "reviewedBy" | "reviewedAt" | "reviewComments" | "createdAt" | "updatedAt", ExtArgs["result"]["assetRequest"]>;
export type AssetRequestInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    asset?: boolean | Prisma.AssetRequest$assetArgs<ExtArgs>;
    category?: boolean | Prisma.AssetRequest$categoryArgs<ExtArgs>;
    reviewedByUser?: boolean | Prisma.AssetRequest$reviewedByUserArgs<ExtArgs>;
    resultingMaintenance?: boolean | Prisma.AssetRequest$resultingMaintenanceArgs<ExtArgs>;
};
export type AssetRequestIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    asset?: boolean | Prisma.AssetRequest$assetArgs<ExtArgs>;
    category?: boolean | Prisma.AssetRequest$categoryArgs<ExtArgs>;
    reviewedByUser?: boolean | Prisma.AssetRequest$reviewedByUserArgs<ExtArgs>;
};
export type AssetRequestIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    asset?: boolean | Prisma.AssetRequest$assetArgs<ExtArgs>;
    category?: boolean | Prisma.AssetRequest$categoryArgs<ExtArgs>;
    reviewedByUser?: boolean | Prisma.AssetRequest$reviewedByUserArgs<ExtArgs>;
};
export type $AssetRequestPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AssetRequest";
    objects: {
        employee: Prisma.$EmployeePayload<ExtArgs>;
        asset: Prisma.$AssetPayload<ExtArgs> | null;
        category: Prisma.$AssetCategoryPayload<ExtArgs> | null;
        reviewedByUser: Prisma.$UserPayload<ExtArgs> | null;
        resultingMaintenance: Prisma.$AssetMaintenancePayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeId: string;
        requestType: $Enums.AssetRequestType;
        assetId: string | null;
        categoryId: string | null;
        reason: string;
        urgency: $Enums.Priority;
        status: $Enums.AssetRequestStatus;
        requestedAt: Date;
        reviewedBy: string | null;
        reviewedAt: Date | null;
        reviewComments: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["assetRequest"]>;
    composites: {};
};
export type AssetRequestGetPayload<S extends boolean | null | undefined | AssetRequestDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload, S>;
export type AssetRequestCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AssetRequestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AssetRequestCountAggregateInputType | true;
};
export interface AssetRequestDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AssetRequest'];
        meta: {
            name: 'AssetRequest';
        };
    };
    findUnique<T extends AssetRequestFindUniqueArgs>(args: Prisma.SelectSubset<T, AssetRequestFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AssetRequestFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AssetRequestFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AssetRequestFindFirstArgs>(args?: Prisma.SelectSubset<T, AssetRequestFindFirstArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AssetRequestFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AssetRequestFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AssetRequestFindManyArgs>(args?: Prisma.SelectSubset<T, AssetRequestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AssetRequestCreateArgs>(args: Prisma.SelectSubset<T, AssetRequestCreateArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AssetRequestCreateManyArgs>(args?: Prisma.SelectSubset<T, AssetRequestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AssetRequestCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AssetRequestCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AssetRequestDeleteArgs>(args: Prisma.SelectSubset<T, AssetRequestDeleteArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AssetRequestUpdateArgs>(args: Prisma.SelectSubset<T, AssetRequestUpdateArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AssetRequestDeleteManyArgs>(args?: Prisma.SelectSubset<T, AssetRequestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AssetRequestUpdateManyArgs>(args: Prisma.SelectSubset<T, AssetRequestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AssetRequestUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AssetRequestUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AssetRequestUpsertArgs>(args: Prisma.SelectSubset<T, AssetRequestUpsertArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AssetRequestCountArgs>(args?: Prisma.Subset<T, AssetRequestCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AssetRequestCountAggregateOutputType> : number>;
    aggregate<T extends AssetRequestAggregateArgs>(args: Prisma.Subset<T, AssetRequestAggregateArgs>): Prisma.PrismaPromise<GetAssetRequestAggregateType<T>>;
    groupBy<T extends AssetRequestGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AssetRequestGroupByArgs['orderBy'];
    } : {
        orderBy?: AssetRequestGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AssetRequestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssetRequestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AssetRequestFieldRefs;
}
export interface Prisma__AssetRequestClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    asset<T extends Prisma.AssetRequest$assetArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetRequest$assetArgs<ExtArgs>>): Prisma.Prisma__AssetClient<runtime.Types.Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    category<T extends Prisma.AssetRequest$categoryArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetRequest$categoryArgs<ExtArgs>>): Prisma.Prisma__AssetCategoryClient<runtime.Types.Result.GetResult<Prisma.$AssetCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    reviewedByUser<T extends Prisma.AssetRequest$reviewedByUserArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetRequest$reviewedByUserArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    resultingMaintenance<T extends Prisma.AssetRequest$resultingMaintenanceArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetRequest$resultingMaintenanceArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AssetRequestFieldRefs {
    readonly id: Prisma.FieldRef<"AssetRequest", 'String'>;
    readonly employeeId: Prisma.FieldRef<"AssetRequest", 'String'>;
    readonly requestType: Prisma.FieldRef<"AssetRequest", 'AssetRequestType'>;
    readonly assetId: Prisma.FieldRef<"AssetRequest", 'String'>;
    readonly categoryId: Prisma.FieldRef<"AssetRequest", 'String'>;
    readonly reason: Prisma.FieldRef<"AssetRequest", 'String'>;
    readonly urgency: Prisma.FieldRef<"AssetRequest", 'Priority'>;
    readonly status: Prisma.FieldRef<"AssetRequest", 'AssetRequestStatus'>;
    readonly requestedAt: Prisma.FieldRef<"AssetRequest", 'DateTime'>;
    readonly reviewedBy: Prisma.FieldRef<"AssetRequest", 'String'>;
    readonly reviewedAt: Prisma.FieldRef<"AssetRequest", 'DateTime'>;
    readonly reviewComments: Prisma.FieldRef<"AssetRequest", 'String'>;
    readonly createdAt: Prisma.FieldRef<"AssetRequest", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AssetRequest", 'DateTime'>;
}
export type AssetRequestFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
    where: Prisma.AssetRequestWhereUniqueInput;
};
export type AssetRequestFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
    where: Prisma.AssetRequestWhereUniqueInput;
};
export type AssetRequestFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AssetRequestFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AssetRequestFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AssetRequestCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetRequestCreateInput, Prisma.AssetRequestUncheckedCreateInput>;
};
export type AssetRequestCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AssetRequestCreateManyInput | Prisma.AssetRequestCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetRequestCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    data: Prisma.AssetRequestCreateManyInput | Prisma.AssetRequestCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AssetRequestIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AssetRequestUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetRequestUpdateInput, Prisma.AssetRequestUncheckedUpdateInput>;
    where: Prisma.AssetRequestWhereUniqueInput;
};
export type AssetRequestUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AssetRequestUpdateManyMutationInput, Prisma.AssetRequestUncheckedUpdateManyInput>;
    where?: Prisma.AssetRequestWhereInput;
    limit?: number;
};
export type AssetRequestUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetRequestUpdateManyMutationInput, Prisma.AssetRequestUncheckedUpdateManyInput>;
    where?: Prisma.AssetRequestWhereInput;
    limit?: number;
    include?: Prisma.AssetRequestIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AssetRequestUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
    where: Prisma.AssetRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetRequestCreateInput, Prisma.AssetRequestUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AssetRequestUpdateInput, Prisma.AssetRequestUncheckedUpdateInput>;
};
export type AssetRequestDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
    where: Prisma.AssetRequestWhereUniqueInput;
};
export type AssetRequestDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetRequestWhereInput;
    limit?: number;
};
export type AssetRequest$assetArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetSelect<ExtArgs> | null;
    omit?: Prisma.AssetOmit<ExtArgs> | null;
    include?: Prisma.AssetInclude<ExtArgs> | null;
    where?: Prisma.AssetWhereInput;
};
export type AssetRequest$categoryArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetCategorySelect<ExtArgs> | null;
    omit?: Prisma.AssetCategoryOmit<ExtArgs> | null;
    include?: Prisma.AssetCategoryInclude<ExtArgs> | null;
    where?: Prisma.AssetCategoryWhereInput;
};
export type AssetRequest$reviewedByUserArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type AssetRequest$resultingMaintenanceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
    where?: Prisma.AssetMaintenanceWhereInput;
};
export type AssetRequestDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
};
