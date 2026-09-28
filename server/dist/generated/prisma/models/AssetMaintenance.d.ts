import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AssetMaintenanceModel = runtime.Types.Result.DefaultSelection<Prisma.$AssetMaintenancePayload>;
export type AggregateAssetMaintenance = {
    _count: AssetMaintenanceCountAggregateOutputType | null;
    _avg: AssetMaintenanceAvgAggregateOutputType | null;
    _sum: AssetMaintenanceSumAggregateOutputType | null;
    _min: AssetMaintenanceMinAggregateOutputType | null;
    _max: AssetMaintenanceMaxAggregateOutputType | null;
};
export type AssetMaintenanceAvgAggregateOutputType = {
    serviceCost: runtime.Decimal | null;
};
export type AssetMaintenanceSumAggregateOutputType = {
    serviceCost: runtime.Decimal | null;
};
export type AssetMaintenanceMinAggregateOutputType = {
    id: string | null;
    assetId: string | null;
    originRequestId: string | null;
    reportedByEmployeeId: string | null;
    issueDescription: string | null;
    status: $Enums.AssetMaintenanceStatus | null;
    vendorId: string | null;
    serviceCost: runtime.Decimal | null;
    reportedAt: Date | null;
    resolvedAt: Date | null;
    resolutionNotes: string | null;
    loggedBy: string | null;
    resolvedBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetMaintenanceMaxAggregateOutputType = {
    id: string | null;
    assetId: string | null;
    originRequestId: string | null;
    reportedByEmployeeId: string | null;
    issueDescription: string | null;
    status: $Enums.AssetMaintenanceStatus | null;
    vendorId: string | null;
    serviceCost: runtime.Decimal | null;
    reportedAt: Date | null;
    resolvedAt: Date | null;
    resolutionNotes: string | null;
    loggedBy: string | null;
    resolvedBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AssetMaintenanceCountAggregateOutputType = {
    id: number;
    assetId: number;
    originRequestId: number;
    reportedByEmployeeId: number;
    issueDescription: number;
    status: number;
    vendorId: number;
    serviceCost: number;
    reportedAt: number;
    resolvedAt: number;
    resolutionNotes: number;
    loggedBy: number;
    resolvedBy: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AssetMaintenanceAvgAggregateInputType = {
    serviceCost?: true;
};
export type AssetMaintenanceSumAggregateInputType = {
    serviceCost?: true;
};
export type AssetMaintenanceMinAggregateInputType = {
    id?: true;
    assetId?: true;
    originRequestId?: true;
    reportedByEmployeeId?: true;
    issueDescription?: true;
    status?: true;
    vendorId?: true;
    serviceCost?: true;
    reportedAt?: true;
    resolvedAt?: true;
    resolutionNotes?: true;
    loggedBy?: true;
    resolvedBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetMaintenanceMaxAggregateInputType = {
    id?: true;
    assetId?: true;
    originRequestId?: true;
    reportedByEmployeeId?: true;
    issueDescription?: true;
    status?: true;
    vendorId?: true;
    serviceCost?: true;
    reportedAt?: true;
    resolvedAt?: true;
    resolutionNotes?: true;
    loggedBy?: true;
    resolvedBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AssetMaintenanceCountAggregateInputType = {
    id?: true;
    assetId?: true;
    originRequestId?: true;
    reportedByEmployeeId?: true;
    issueDescription?: true;
    status?: true;
    vendorId?: true;
    serviceCost?: true;
    reportedAt?: true;
    resolvedAt?: true;
    resolutionNotes?: true;
    loggedBy?: true;
    resolvedBy?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AssetMaintenanceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetMaintenanceWhereInput;
    orderBy?: Prisma.AssetMaintenanceOrderByWithRelationInput | Prisma.AssetMaintenanceOrderByWithRelationInput[];
    cursor?: Prisma.AssetMaintenanceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AssetMaintenanceCountAggregateInputType;
    _avg?: AssetMaintenanceAvgAggregateInputType;
    _sum?: AssetMaintenanceSumAggregateInputType;
    _min?: AssetMaintenanceMinAggregateInputType;
    _max?: AssetMaintenanceMaxAggregateInputType;
};
export type GetAssetMaintenanceAggregateType<T extends AssetMaintenanceAggregateArgs> = {
    [P in keyof T & keyof AggregateAssetMaintenance]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAssetMaintenance[P]> : Prisma.GetScalarType<T[P], AggregateAssetMaintenance[P]>;
};
export type AssetMaintenanceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetMaintenanceWhereInput;
    orderBy?: Prisma.AssetMaintenanceOrderByWithAggregationInput | Prisma.AssetMaintenanceOrderByWithAggregationInput[];
    by: Prisma.AssetMaintenanceScalarFieldEnum[] | Prisma.AssetMaintenanceScalarFieldEnum;
    having?: Prisma.AssetMaintenanceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AssetMaintenanceCountAggregateInputType | true;
    _avg?: AssetMaintenanceAvgAggregateInputType;
    _sum?: AssetMaintenanceSumAggregateInputType;
    _min?: AssetMaintenanceMinAggregateInputType;
    _max?: AssetMaintenanceMaxAggregateInputType;
};
export type AssetMaintenanceGroupByOutputType = {
    id: string;
    assetId: string;
    originRequestId: string | null;
    reportedByEmployeeId: string | null;
    issueDescription: string;
    status: $Enums.AssetMaintenanceStatus;
    vendorId: string | null;
    serviceCost: runtime.Decimal | null;
    reportedAt: Date;
    resolvedAt: Date | null;
    resolutionNotes: string | null;
    loggedBy: string;
    resolvedBy: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: AssetMaintenanceCountAggregateOutputType | null;
    _avg: AssetMaintenanceAvgAggregateOutputType | null;
    _sum: AssetMaintenanceSumAggregateOutputType | null;
    _min: AssetMaintenanceMinAggregateOutputType | null;
    _max: AssetMaintenanceMaxAggregateOutputType | null;
};
export type GetAssetMaintenanceGroupByPayload<T extends AssetMaintenanceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AssetMaintenanceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AssetMaintenanceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AssetMaintenanceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AssetMaintenanceGroupByOutputType[P]>;
}>>;
export type AssetMaintenanceWhereInput = {
    AND?: Prisma.AssetMaintenanceWhereInput | Prisma.AssetMaintenanceWhereInput[];
    OR?: Prisma.AssetMaintenanceWhereInput[];
    NOT?: Prisma.AssetMaintenanceWhereInput | Prisma.AssetMaintenanceWhereInput[];
    id?: Prisma.UuidFilter<"AssetMaintenance"> | string;
    assetId?: Prisma.UuidFilter<"AssetMaintenance"> | string;
    originRequestId?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    reportedByEmployeeId?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    issueDescription?: Prisma.StringFilter<"AssetMaintenance"> | string;
    status?: Prisma.EnumAssetMaintenanceStatusFilter<"AssetMaintenance"> | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    serviceCost?: Prisma.DecimalNullableFilter<"AssetMaintenance"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
    resolvedAt?: Prisma.DateTimeNullableFilter<"AssetMaintenance"> | Date | string | null;
    resolutionNotes?: Prisma.StringNullableFilter<"AssetMaintenance"> | string | null;
    loggedBy?: Prisma.UuidFilter<"AssetMaintenance"> | string;
    resolvedBy?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
    asset?: Prisma.XOR<Prisma.AssetScalarRelationFilter, Prisma.AssetWhereInput>;
    originRequest?: Prisma.XOR<Prisma.AssetRequestNullableScalarRelationFilter, Prisma.AssetRequestWhereInput> | null;
    reportedByEmployee?: Prisma.XOR<Prisma.EmployeeNullableScalarRelationFilter, Prisma.EmployeeWhereInput> | null;
    vendor?: Prisma.XOR<Prisma.AssetVendorNullableScalarRelationFilter, Prisma.AssetVendorWhereInput> | null;
    loggedByUser?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    resolvedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type AssetMaintenanceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    originRequestId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reportedByEmployeeId?: Prisma.SortOrderInput | Prisma.SortOrder;
    issueDescription?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrderInput | Prisma.SortOrder;
    serviceCost?: Prisma.SortOrderInput | Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    resolutionNotes?: Prisma.SortOrderInput | Prisma.SortOrder;
    loggedBy?: Prisma.SortOrder;
    resolvedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    asset?: Prisma.AssetOrderByWithRelationInput;
    originRequest?: Prisma.AssetRequestOrderByWithRelationInput;
    reportedByEmployee?: Prisma.EmployeeOrderByWithRelationInput;
    vendor?: Prisma.AssetVendorOrderByWithRelationInput;
    loggedByUser?: Prisma.UserOrderByWithRelationInput;
    resolvedByUser?: Prisma.UserOrderByWithRelationInput;
};
export type AssetMaintenanceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    originRequestId?: string;
    AND?: Prisma.AssetMaintenanceWhereInput | Prisma.AssetMaintenanceWhereInput[];
    OR?: Prisma.AssetMaintenanceWhereInput[];
    NOT?: Prisma.AssetMaintenanceWhereInput | Prisma.AssetMaintenanceWhereInput[];
    assetId?: Prisma.UuidFilter<"AssetMaintenance"> | string;
    reportedByEmployeeId?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    issueDescription?: Prisma.StringFilter<"AssetMaintenance"> | string;
    status?: Prisma.EnumAssetMaintenanceStatusFilter<"AssetMaintenance"> | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    serviceCost?: Prisma.DecimalNullableFilter<"AssetMaintenance"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
    resolvedAt?: Prisma.DateTimeNullableFilter<"AssetMaintenance"> | Date | string | null;
    resolutionNotes?: Prisma.StringNullableFilter<"AssetMaintenance"> | string | null;
    loggedBy?: Prisma.UuidFilter<"AssetMaintenance"> | string;
    resolvedBy?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
    asset?: Prisma.XOR<Prisma.AssetScalarRelationFilter, Prisma.AssetWhereInput>;
    originRequest?: Prisma.XOR<Prisma.AssetRequestNullableScalarRelationFilter, Prisma.AssetRequestWhereInput> | null;
    reportedByEmployee?: Prisma.XOR<Prisma.EmployeeNullableScalarRelationFilter, Prisma.EmployeeWhereInput> | null;
    vendor?: Prisma.XOR<Prisma.AssetVendorNullableScalarRelationFilter, Prisma.AssetVendorWhereInput> | null;
    loggedByUser?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    resolvedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "originRequestId">;
export type AssetMaintenanceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    originRequestId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reportedByEmployeeId?: Prisma.SortOrderInput | Prisma.SortOrder;
    issueDescription?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrderInput | Prisma.SortOrder;
    serviceCost?: Prisma.SortOrderInput | Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    resolutionNotes?: Prisma.SortOrderInput | Prisma.SortOrder;
    loggedBy?: Prisma.SortOrder;
    resolvedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AssetMaintenanceCountOrderByAggregateInput;
    _avg?: Prisma.AssetMaintenanceAvgOrderByAggregateInput;
    _max?: Prisma.AssetMaintenanceMaxOrderByAggregateInput;
    _min?: Prisma.AssetMaintenanceMinOrderByAggregateInput;
    _sum?: Prisma.AssetMaintenanceSumOrderByAggregateInput;
};
export type AssetMaintenanceScalarWhereWithAggregatesInput = {
    AND?: Prisma.AssetMaintenanceScalarWhereWithAggregatesInput | Prisma.AssetMaintenanceScalarWhereWithAggregatesInput[];
    OR?: Prisma.AssetMaintenanceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AssetMaintenanceScalarWhereWithAggregatesInput | Prisma.AssetMaintenanceScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"AssetMaintenance"> | string;
    assetId?: Prisma.UuidWithAggregatesFilter<"AssetMaintenance"> | string;
    originRequestId?: Prisma.UuidNullableWithAggregatesFilter<"AssetMaintenance"> | string | null;
    reportedByEmployeeId?: Prisma.UuidNullableWithAggregatesFilter<"AssetMaintenance"> | string | null;
    issueDescription?: Prisma.StringWithAggregatesFilter<"AssetMaintenance"> | string;
    status?: Prisma.EnumAssetMaintenanceStatusWithAggregatesFilter<"AssetMaintenance"> | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.UuidNullableWithAggregatesFilter<"AssetMaintenance"> | string | null;
    serviceCost?: Prisma.DecimalNullableWithAggregatesFilter<"AssetMaintenance"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeWithAggregatesFilter<"AssetMaintenance"> | Date | string;
    resolvedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"AssetMaintenance"> | Date | string | null;
    resolutionNotes?: Prisma.StringNullableWithAggregatesFilter<"AssetMaintenance"> | string | null;
    loggedBy?: Prisma.UuidWithAggregatesFilter<"AssetMaintenance"> | string;
    resolvedBy?: Prisma.UuidNullableWithAggregatesFilter<"AssetMaintenance"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"AssetMaintenance"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"AssetMaintenance"> | Date | string;
};
export type AssetMaintenanceCreateInput = {
    id?: string;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    asset: Prisma.AssetCreateNestedOneWithoutMaintenancesInput;
    originRequest?: Prisma.AssetRequestCreateNestedOneWithoutResultingMaintenanceInput;
    reportedByEmployee?: Prisma.EmployeeCreateNestedOneWithoutReportedAssetMaintenancesInput;
    vendor?: Prisma.AssetVendorCreateNestedOneWithoutMaintenanceRecordsInput;
    loggedByUser: Prisma.UserCreateNestedOneWithoutLoggedAssetMaintenancesInput;
    resolvedByUser?: Prisma.UserCreateNestedOneWithoutResolvedAssetMaintenancesInput;
};
export type AssetMaintenanceUncheckedCreateInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneRequiredWithoutMaintenancesNestedInput;
    originRequest?: Prisma.AssetRequestUpdateOneWithoutResultingMaintenanceNestedInput;
    reportedByEmployee?: Prisma.EmployeeUpdateOneWithoutReportedAssetMaintenancesNestedInput;
    vendor?: Prisma.AssetVendorUpdateOneWithoutMaintenanceRecordsNestedInput;
    loggedByUser?: Prisma.UserUpdateOneRequiredWithoutLoggedAssetMaintenancesNestedInput;
    resolvedByUser?: Prisma.UserUpdateOneWithoutResolvedAssetMaintenancesNestedInput;
};
export type AssetMaintenanceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceCreateManyInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceListRelationFilter = {
    every?: Prisma.AssetMaintenanceWhereInput;
    some?: Prisma.AssetMaintenanceWhereInput;
    none?: Prisma.AssetMaintenanceWhereInput;
};
export type AssetMaintenanceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AssetMaintenanceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    originRequestId?: Prisma.SortOrder;
    reportedByEmployeeId?: Prisma.SortOrder;
    issueDescription?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrder;
    serviceCost?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrder;
    resolutionNotes?: Prisma.SortOrder;
    loggedBy?: Prisma.SortOrder;
    resolvedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetMaintenanceAvgOrderByAggregateInput = {
    serviceCost?: Prisma.SortOrder;
};
export type AssetMaintenanceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    originRequestId?: Prisma.SortOrder;
    reportedByEmployeeId?: Prisma.SortOrder;
    issueDescription?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrder;
    serviceCost?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrder;
    resolutionNotes?: Prisma.SortOrder;
    loggedBy?: Prisma.SortOrder;
    resolvedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetMaintenanceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    assetId?: Prisma.SortOrder;
    originRequestId?: Prisma.SortOrder;
    reportedByEmployeeId?: Prisma.SortOrder;
    issueDescription?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrder;
    serviceCost?: Prisma.SortOrder;
    reportedAt?: Prisma.SortOrder;
    resolvedAt?: Prisma.SortOrder;
    resolutionNotes?: Prisma.SortOrder;
    loggedBy?: Prisma.SortOrder;
    resolvedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AssetMaintenanceSumOrderByAggregateInput = {
    serviceCost?: Prisma.SortOrder;
};
export type AssetMaintenanceNullableScalarRelationFilter = {
    is?: Prisma.AssetMaintenanceWhereInput | null;
    isNot?: Prisma.AssetMaintenanceWhereInput | null;
};
export type AssetMaintenanceCreateNestedManyWithoutLoggedByUserInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput> | Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput | Prisma.AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyLoggedByUserInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceCreateNestedManyWithoutResolvedByUserInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput> | Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput | Prisma.AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyResolvedByUserInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUncheckedCreateNestedManyWithoutLoggedByUserInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput> | Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput | Prisma.AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyLoggedByUserInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUncheckedCreateNestedManyWithoutResolvedByUserInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput> | Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput | Prisma.AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyResolvedByUserInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUpdateManyWithoutLoggedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput> | Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput | Prisma.AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutLoggedByUserInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutLoggedByUserInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyLoggedByUserInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutLoggedByUserInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutLoggedByUserInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutLoggedByUserInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutLoggedByUserInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceUpdateManyWithoutResolvedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput> | Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput | Prisma.AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutResolvedByUserInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutResolvedByUserInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyResolvedByUserInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutResolvedByUserInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutResolvedByUserInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutResolvedByUserInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutResolvedByUserInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceUncheckedUpdateManyWithoutLoggedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput> | Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput | Prisma.AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutLoggedByUserInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutLoggedByUserInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyLoggedByUserInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutLoggedByUserInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutLoggedByUserInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutLoggedByUserInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutLoggedByUserInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceUncheckedUpdateManyWithoutResolvedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput> | Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput | Prisma.AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutResolvedByUserInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutResolvedByUserInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyResolvedByUserInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutResolvedByUserInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutResolvedByUserInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutResolvedByUserInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutResolvedByUserInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceCreateNestedManyWithoutReportedByEmployeeInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput, Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput> | Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyReportedByEmployeeInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUncheckedCreateNestedManyWithoutReportedByEmployeeInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput, Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput> | Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyReportedByEmployeeInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUpdateManyWithoutReportedByEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput, Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput> | Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutReportedByEmployeeInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyReportedByEmployeeInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutReportedByEmployeeInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutReportedByEmployeeInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceUncheckedUpdateManyWithoutReportedByEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput, Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput> | Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutReportedByEmployeeInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyReportedByEmployeeInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutReportedByEmployeeInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutReportedByEmployeeInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutReportedByEmployeeInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceCreateNestedManyWithoutVendorInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutVendorInput, Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput> | Prisma.AssetMaintenanceCreateWithoutVendorInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutVendorInput | Prisma.AssetMaintenanceCreateOrConnectWithoutVendorInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyVendorInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUncheckedCreateNestedManyWithoutVendorInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutVendorInput, Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput> | Prisma.AssetMaintenanceCreateWithoutVendorInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutVendorInput | Prisma.AssetMaintenanceCreateOrConnectWithoutVendorInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyVendorInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUpdateManyWithoutVendorNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutVendorInput, Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput> | Prisma.AssetMaintenanceCreateWithoutVendorInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutVendorInput | Prisma.AssetMaintenanceCreateOrConnectWithoutVendorInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutVendorInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutVendorInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyVendorInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutVendorInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutVendorInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutVendorInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutVendorInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceUncheckedUpdateManyWithoutVendorNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutVendorInput, Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput> | Prisma.AssetMaintenanceCreateWithoutVendorInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutVendorInput | Prisma.AssetMaintenanceCreateOrConnectWithoutVendorInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutVendorInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutVendorInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyVendorInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutVendorInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutVendorInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutVendorInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutVendorInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceCreateNestedManyWithoutAssetInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutAssetInput, Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput> | Prisma.AssetMaintenanceCreateWithoutAssetInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutAssetInput | Prisma.AssetMaintenanceCreateOrConnectWithoutAssetInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyAssetInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUncheckedCreateNestedManyWithoutAssetInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutAssetInput, Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput> | Prisma.AssetMaintenanceCreateWithoutAssetInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutAssetInput | Prisma.AssetMaintenanceCreateOrConnectWithoutAssetInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyAssetInputEnvelope;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
};
export type AssetMaintenanceUpdateManyWithoutAssetNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutAssetInput, Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput> | Prisma.AssetMaintenanceCreateWithoutAssetInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutAssetInput | Prisma.AssetMaintenanceCreateOrConnectWithoutAssetInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutAssetInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutAssetInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyAssetInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutAssetInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutAssetInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutAssetInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutAssetInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type AssetMaintenanceUncheckedUpdateManyWithoutAssetNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutAssetInput, Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput> | Prisma.AssetMaintenanceCreateWithoutAssetInput[] | Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput[];
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutAssetInput | Prisma.AssetMaintenanceCreateOrConnectWithoutAssetInput[];
    upsert?: Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutAssetInput | Prisma.AssetMaintenanceUpsertWithWhereUniqueWithoutAssetInput[];
    createMany?: Prisma.AssetMaintenanceCreateManyAssetInputEnvelope;
    set?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    disconnect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    delete?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    connect?: Prisma.AssetMaintenanceWhereUniqueInput | Prisma.AssetMaintenanceWhereUniqueInput[];
    update?: Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutAssetInput | Prisma.AssetMaintenanceUpdateWithWhereUniqueWithoutAssetInput[];
    updateMany?: Prisma.AssetMaintenanceUpdateManyWithWhereWithoutAssetInput | Prisma.AssetMaintenanceUpdateManyWithWhereWithoutAssetInput[];
    deleteMany?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
};
export type EnumAssetMaintenanceStatusFieldUpdateOperationsInput = {
    set?: $Enums.AssetMaintenanceStatus;
};
export type AssetMaintenanceCreateNestedOneWithoutOriginRequestInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutOriginRequestInput, Prisma.AssetMaintenanceUncheckedCreateWithoutOriginRequestInput>;
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutOriginRequestInput;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput;
};
export type AssetMaintenanceUncheckedCreateNestedOneWithoutOriginRequestInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutOriginRequestInput, Prisma.AssetMaintenanceUncheckedCreateWithoutOriginRequestInput>;
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutOriginRequestInput;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput;
};
export type AssetMaintenanceUpdateOneWithoutOriginRequestNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutOriginRequestInput, Prisma.AssetMaintenanceUncheckedCreateWithoutOriginRequestInput>;
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutOriginRequestInput;
    upsert?: Prisma.AssetMaintenanceUpsertWithoutOriginRequestInput;
    disconnect?: Prisma.AssetMaintenanceWhereInput | boolean;
    delete?: Prisma.AssetMaintenanceWhereInput | boolean;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetMaintenanceUpdateToOneWithWhereWithoutOriginRequestInput, Prisma.AssetMaintenanceUpdateWithoutOriginRequestInput>, Prisma.AssetMaintenanceUncheckedUpdateWithoutOriginRequestInput>;
};
export type AssetMaintenanceUncheckedUpdateOneWithoutOriginRequestNestedInput = {
    create?: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutOriginRequestInput, Prisma.AssetMaintenanceUncheckedCreateWithoutOriginRequestInput>;
    connectOrCreate?: Prisma.AssetMaintenanceCreateOrConnectWithoutOriginRequestInput;
    upsert?: Prisma.AssetMaintenanceUpsertWithoutOriginRequestInput;
    disconnect?: Prisma.AssetMaintenanceWhereInput | boolean;
    delete?: Prisma.AssetMaintenanceWhereInput | boolean;
    connect?: Prisma.AssetMaintenanceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AssetMaintenanceUpdateToOneWithWhereWithoutOriginRequestInput, Prisma.AssetMaintenanceUpdateWithoutOriginRequestInput>, Prisma.AssetMaintenanceUncheckedUpdateWithoutOriginRequestInput>;
};
export type AssetMaintenanceCreateWithoutLoggedByUserInput = {
    id?: string;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    asset: Prisma.AssetCreateNestedOneWithoutMaintenancesInput;
    originRequest?: Prisma.AssetRequestCreateNestedOneWithoutResultingMaintenanceInput;
    reportedByEmployee?: Prisma.EmployeeCreateNestedOneWithoutReportedAssetMaintenancesInput;
    vendor?: Prisma.AssetVendorCreateNestedOneWithoutMaintenanceRecordsInput;
    resolvedByUser?: Prisma.UserCreateNestedOneWithoutResolvedAssetMaintenancesInput;
};
export type AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceCreateOrConnectWithoutLoggedByUserInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput>;
};
export type AssetMaintenanceCreateManyLoggedByUserInputEnvelope = {
    data: Prisma.AssetMaintenanceCreateManyLoggedByUserInput | Prisma.AssetMaintenanceCreateManyLoggedByUserInput[];
    skipDuplicates?: boolean;
};
export type AssetMaintenanceCreateWithoutResolvedByUserInput = {
    id?: string;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    asset: Prisma.AssetCreateNestedOneWithoutMaintenancesInput;
    originRequest?: Prisma.AssetRequestCreateNestedOneWithoutResultingMaintenanceInput;
    reportedByEmployee?: Prisma.EmployeeCreateNestedOneWithoutReportedAssetMaintenancesInput;
    vendor?: Prisma.AssetVendorCreateNestedOneWithoutMaintenanceRecordsInput;
    loggedByUser: Prisma.UserCreateNestedOneWithoutLoggedAssetMaintenancesInput;
};
export type AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceCreateOrConnectWithoutResolvedByUserInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput>;
};
export type AssetMaintenanceCreateManyResolvedByUserInputEnvelope = {
    data: Prisma.AssetMaintenanceCreateManyResolvedByUserInput | Prisma.AssetMaintenanceCreateManyResolvedByUserInput[];
    skipDuplicates?: boolean;
};
export type AssetMaintenanceUpsertWithWhereUniqueWithoutLoggedByUserInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutLoggedByUserInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutLoggedByUserInput>;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutLoggedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutLoggedByUserInput>;
};
export type AssetMaintenanceUpdateWithWhereUniqueWithoutLoggedByUserInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutLoggedByUserInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutLoggedByUserInput>;
};
export type AssetMaintenanceUpdateManyWithWhereWithoutLoggedByUserInput = {
    where: Prisma.AssetMaintenanceScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateManyMutationInput, Prisma.AssetMaintenanceUncheckedUpdateManyWithoutLoggedByUserInput>;
};
export type AssetMaintenanceScalarWhereInput = {
    AND?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
    OR?: Prisma.AssetMaintenanceScalarWhereInput[];
    NOT?: Prisma.AssetMaintenanceScalarWhereInput | Prisma.AssetMaintenanceScalarWhereInput[];
    id?: Prisma.UuidFilter<"AssetMaintenance"> | string;
    assetId?: Prisma.UuidFilter<"AssetMaintenance"> | string;
    originRequestId?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    reportedByEmployeeId?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    issueDescription?: Prisma.StringFilter<"AssetMaintenance"> | string;
    status?: Prisma.EnumAssetMaintenanceStatusFilter<"AssetMaintenance"> | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    serviceCost?: Prisma.DecimalNullableFilter<"AssetMaintenance"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
    resolvedAt?: Prisma.DateTimeNullableFilter<"AssetMaintenance"> | Date | string | null;
    resolutionNotes?: Prisma.StringNullableFilter<"AssetMaintenance"> | string | null;
    loggedBy?: Prisma.UuidFilter<"AssetMaintenance"> | string;
    resolvedBy?: Prisma.UuidNullableFilter<"AssetMaintenance"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"AssetMaintenance"> | Date | string;
};
export type AssetMaintenanceUpsertWithWhereUniqueWithoutResolvedByUserInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutResolvedByUserInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutResolvedByUserInput>;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutResolvedByUserInput, Prisma.AssetMaintenanceUncheckedCreateWithoutResolvedByUserInput>;
};
export type AssetMaintenanceUpdateWithWhereUniqueWithoutResolvedByUserInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutResolvedByUserInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutResolvedByUserInput>;
};
export type AssetMaintenanceUpdateManyWithWhereWithoutResolvedByUserInput = {
    where: Prisma.AssetMaintenanceScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateManyMutationInput, Prisma.AssetMaintenanceUncheckedUpdateManyWithoutResolvedByUserInput>;
};
export type AssetMaintenanceCreateWithoutReportedByEmployeeInput = {
    id?: string;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    asset: Prisma.AssetCreateNestedOneWithoutMaintenancesInput;
    originRequest?: Prisma.AssetRequestCreateNestedOneWithoutResultingMaintenanceInput;
    vendor?: Prisma.AssetVendorCreateNestedOneWithoutMaintenanceRecordsInput;
    loggedByUser: Prisma.UserCreateNestedOneWithoutLoggedAssetMaintenancesInput;
    resolvedByUser?: Prisma.UserCreateNestedOneWithoutResolvedAssetMaintenancesInput;
};
export type AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceCreateOrConnectWithoutReportedByEmployeeInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput, Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput>;
};
export type AssetMaintenanceCreateManyReportedByEmployeeInputEnvelope = {
    data: Prisma.AssetMaintenanceCreateManyReportedByEmployeeInput | Prisma.AssetMaintenanceCreateManyReportedByEmployeeInput[];
    skipDuplicates?: boolean;
};
export type AssetMaintenanceUpsertWithWhereUniqueWithoutReportedByEmployeeInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutReportedByEmployeeInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutReportedByEmployeeInput>;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutReportedByEmployeeInput, Prisma.AssetMaintenanceUncheckedCreateWithoutReportedByEmployeeInput>;
};
export type AssetMaintenanceUpdateWithWhereUniqueWithoutReportedByEmployeeInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutReportedByEmployeeInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutReportedByEmployeeInput>;
};
export type AssetMaintenanceUpdateManyWithWhereWithoutReportedByEmployeeInput = {
    where: Prisma.AssetMaintenanceScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateManyMutationInput, Prisma.AssetMaintenanceUncheckedUpdateManyWithoutReportedByEmployeeInput>;
};
export type AssetMaintenanceCreateWithoutVendorInput = {
    id?: string;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    asset: Prisma.AssetCreateNestedOneWithoutMaintenancesInput;
    originRequest?: Prisma.AssetRequestCreateNestedOneWithoutResultingMaintenanceInput;
    reportedByEmployee?: Prisma.EmployeeCreateNestedOneWithoutReportedAssetMaintenancesInput;
    loggedByUser: Prisma.UserCreateNestedOneWithoutLoggedAssetMaintenancesInput;
    resolvedByUser?: Prisma.UserCreateNestedOneWithoutResolvedAssetMaintenancesInput;
};
export type AssetMaintenanceUncheckedCreateWithoutVendorInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceCreateOrConnectWithoutVendorInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutVendorInput, Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput>;
};
export type AssetMaintenanceCreateManyVendorInputEnvelope = {
    data: Prisma.AssetMaintenanceCreateManyVendorInput | Prisma.AssetMaintenanceCreateManyVendorInput[];
    skipDuplicates?: boolean;
};
export type AssetMaintenanceUpsertWithWhereUniqueWithoutVendorInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutVendorInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutVendorInput>;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutVendorInput, Prisma.AssetMaintenanceUncheckedCreateWithoutVendorInput>;
};
export type AssetMaintenanceUpdateWithWhereUniqueWithoutVendorInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutVendorInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutVendorInput>;
};
export type AssetMaintenanceUpdateManyWithWhereWithoutVendorInput = {
    where: Prisma.AssetMaintenanceScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateManyMutationInput, Prisma.AssetMaintenanceUncheckedUpdateManyWithoutVendorInput>;
};
export type AssetMaintenanceCreateWithoutAssetInput = {
    id?: string;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    originRequest?: Prisma.AssetRequestCreateNestedOneWithoutResultingMaintenanceInput;
    reportedByEmployee?: Prisma.EmployeeCreateNestedOneWithoutReportedAssetMaintenancesInput;
    vendor?: Prisma.AssetVendorCreateNestedOneWithoutMaintenanceRecordsInput;
    loggedByUser: Prisma.UserCreateNestedOneWithoutLoggedAssetMaintenancesInput;
    resolvedByUser?: Prisma.UserCreateNestedOneWithoutResolvedAssetMaintenancesInput;
};
export type AssetMaintenanceUncheckedCreateWithoutAssetInput = {
    id?: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceCreateOrConnectWithoutAssetInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutAssetInput, Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput>;
};
export type AssetMaintenanceCreateManyAssetInputEnvelope = {
    data: Prisma.AssetMaintenanceCreateManyAssetInput | Prisma.AssetMaintenanceCreateManyAssetInput[];
    skipDuplicates?: boolean;
};
export type AssetMaintenanceUpsertWithWhereUniqueWithoutAssetInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    update: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutAssetInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutAssetInput>;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutAssetInput, Prisma.AssetMaintenanceUncheckedCreateWithoutAssetInput>;
};
export type AssetMaintenanceUpdateWithWhereUniqueWithoutAssetInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutAssetInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutAssetInput>;
};
export type AssetMaintenanceUpdateManyWithWhereWithoutAssetInput = {
    where: Prisma.AssetMaintenanceScalarWhereInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateManyMutationInput, Prisma.AssetMaintenanceUncheckedUpdateManyWithoutAssetInput>;
};
export type AssetMaintenanceCreateWithoutOriginRequestInput = {
    id?: string;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    asset: Prisma.AssetCreateNestedOneWithoutMaintenancesInput;
    reportedByEmployee?: Prisma.EmployeeCreateNestedOneWithoutReportedAssetMaintenancesInput;
    vendor?: Prisma.AssetVendorCreateNestedOneWithoutMaintenanceRecordsInput;
    loggedByUser: Prisma.UserCreateNestedOneWithoutLoggedAssetMaintenancesInput;
    resolvedByUser?: Prisma.UserCreateNestedOneWithoutResolvedAssetMaintenancesInput;
};
export type AssetMaintenanceUncheckedCreateWithoutOriginRequestInput = {
    id?: string;
    assetId: string;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceCreateOrConnectWithoutOriginRequestInput = {
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutOriginRequestInput, Prisma.AssetMaintenanceUncheckedCreateWithoutOriginRequestInput>;
};
export type AssetMaintenanceUpsertWithoutOriginRequestInput = {
    update: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutOriginRequestInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutOriginRequestInput>;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateWithoutOriginRequestInput, Prisma.AssetMaintenanceUncheckedCreateWithoutOriginRequestInput>;
    where?: Prisma.AssetMaintenanceWhereInput;
};
export type AssetMaintenanceUpdateToOneWithWhereWithoutOriginRequestInput = {
    where?: Prisma.AssetMaintenanceWhereInput;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateWithoutOriginRequestInput, Prisma.AssetMaintenanceUncheckedUpdateWithoutOriginRequestInput>;
};
export type AssetMaintenanceUpdateWithoutOriginRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneRequiredWithoutMaintenancesNestedInput;
    reportedByEmployee?: Prisma.EmployeeUpdateOneWithoutReportedAssetMaintenancesNestedInput;
    vendor?: Prisma.AssetVendorUpdateOneWithoutMaintenanceRecordsNestedInput;
    loggedByUser?: Prisma.UserUpdateOneRequiredWithoutLoggedAssetMaintenancesNestedInput;
    resolvedByUser?: Prisma.UserUpdateOneWithoutResolvedAssetMaintenancesNestedInput;
};
export type AssetMaintenanceUncheckedUpdateWithoutOriginRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceCreateManyLoggedByUserInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceCreateManyResolvedByUserInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceUpdateWithoutLoggedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneRequiredWithoutMaintenancesNestedInput;
    originRequest?: Prisma.AssetRequestUpdateOneWithoutResultingMaintenanceNestedInput;
    reportedByEmployee?: Prisma.EmployeeUpdateOneWithoutReportedAssetMaintenancesNestedInput;
    vendor?: Prisma.AssetVendorUpdateOneWithoutMaintenanceRecordsNestedInput;
    resolvedByUser?: Prisma.UserUpdateOneWithoutResolvedAssetMaintenancesNestedInput;
};
export type AssetMaintenanceUncheckedUpdateWithoutLoggedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceUncheckedUpdateManyWithoutLoggedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceUpdateWithoutResolvedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneRequiredWithoutMaintenancesNestedInput;
    originRequest?: Prisma.AssetRequestUpdateOneWithoutResultingMaintenanceNestedInput;
    reportedByEmployee?: Prisma.EmployeeUpdateOneWithoutReportedAssetMaintenancesNestedInput;
    vendor?: Prisma.AssetVendorUpdateOneWithoutMaintenanceRecordsNestedInput;
    loggedByUser?: Prisma.UserUpdateOneRequiredWithoutLoggedAssetMaintenancesNestedInput;
};
export type AssetMaintenanceUncheckedUpdateWithoutResolvedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceUncheckedUpdateManyWithoutResolvedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceCreateManyReportedByEmployeeInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceUpdateWithoutReportedByEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneRequiredWithoutMaintenancesNestedInput;
    originRequest?: Prisma.AssetRequestUpdateOneWithoutResultingMaintenanceNestedInput;
    vendor?: Prisma.AssetVendorUpdateOneWithoutMaintenanceRecordsNestedInput;
    loggedByUser?: Prisma.UserUpdateOneRequiredWithoutLoggedAssetMaintenancesNestedInput;
    resolvedByUser?: Prisma.UserUpdateOneWithoutResolvedAssetMaintenancesNestedInput;
};
export type AssetMaintenanceUncheckedUpdateWithoutReportedByEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceUncheckedUpdateManyWithoutReportedByEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceCreateManyVendorInput = {
    id?: string;
    assetId: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceUpdateWithoutVendorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    asset?: Prisma.AssetUpdateOneRequiredWithoutMaintenancesNestedInput;
    originRequest?: Prisma.AssetRequestUpdateOneWithoutResultingMaintenanceNestedInput;
    reportedByEmployee?: Prisma.EmployeeUpdateOneWithoutReportedAssetMaintenancesNestedInput;
    loggedByUser?: Prisma.UserUpdateOneRequiredWithoutLoggedAssetMaintenancesNestedInput;
    resolvedByUser?: Prisma.UserUpdateOneWithoutResolvedAssetMaintenancesNestedInput;
};
export type AssetMaintenanceUncheckedUpdateWithoutVendorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceUncheckedUpdateManyWithoutVendorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    assetId?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceCreateManyAssetInput = {
    id?: string;
    originRequestId?: string | null;
    reportedByEmployeeId?: string | null;
    issueDescription: string;
    status?: $Enums.AssetMaintenanceStatus;
    vendorId?: string | null;
    serviceCost?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt: Date | string;
    resolvedAt?: Date | string | null;
    resolutionNotes?: string | null;
    loggedBy: string;
    resolvedBy?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AssetMaintenanceUpdateWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    originRequest?: Prisma.AssetRequestUpdateOneWithoutResultingMaintenanceNestedInput;
    reportedByEmployee?: Prisma.EmployeeUpdateOneWithoutReportedAssetMaintenancesNestedInput;
    vendor?: Prisma.AssetVendorUpdateOneWithoutMaintenanceRecordsNestedInput;
    loggedByUser?: Prisma.UserUpdateOneRequiredWithoutLoggedAssetMaintenancesNestedInput;
    resolvedByUser?: Prisma.UserUpdateOneWithoutResolvedAssetMaintenancesNestedInput;
};
export type AssetMaintenanceUncheckedUpdateWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceUncheckedUpdateManyWithoutAssetInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    originRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reportedByEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    issueDescription?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumAssetMaintenanceStatusFieldUpdateOperationsInput | $Enums.AssetMaintenanceStatus;
    vendorId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    serviceCost?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    reportedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    resolvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    resolutionNotes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    loggedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    resolvedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AssetMaintenanceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assetId?: boolean;
    originRequestId?: boolean;
    reportedByEmployeeId?: boolean;
    issueDescription?: boolean;
    status?: boolean;
    vendorId?: boolean;
    serviceCost?: boolean;
    reportedAt?: boolean;
    resolvedAt?: boolean;
    resolutionNotes?: boolean;
    loggedBy?: boolean;
    resolvedBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    originRequest?: boolean | Prisma.AssetMaintenance$originRequestArgs<ExtArgs>;
    reportedByEmployee?: boolean | Prisma.AssetMaintenance$reportedByEmployeeArgs<ExtArgs>;
    vendor?: boolean | Prisma.AssetMaintenance$vendorArgs<ExtArgs>;
    loggedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    resolvedByUser?: boolean | Prisma.AssetMaintenance$resolvedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["assetMaintenance"]>;
export type AssetMaintenanceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assetId?: boolean;
    originRequestId?: boolean;
    reportedByEmployeeId?: boolean;
    issueDescription?: boolean;
    status?: boolean;
    vendorId?: boolean;
    serviceCost?: boolean;
    reportedAt?: boolean;
    resolvedAt?: boolean;
    resolutionNotes?: boolean;
    loggedBy?: boolean;
    resolvedBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    originRequest?: boolean | Prisma.AssetMaintenance$originRequestArgs<ExtArgs>;
    reportedByEmployee?: boolean | Prisma.AssetMaintenance$reportedByEmployeeArgs<ExtArgs>;
    vendor?: boolean | Prisma.AssetMaintenance$vendorArgs<ExtArgs>;
    loggedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    resolvedByUser?: boolean | Prisma.AssetMaintenance$resolvedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["assetMaintenance"]>;
export type AssetMaintenanceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    assetId?: boolean;
    originRequestId?: boolean;
    reportedByEmployeeId?: boolean;
    issueDescription?: boolean;
    status?: boolean;
    vendorId?: boolean;
    serviceCost?: boolean;
    reportedAt?: boolean;
    resolvedAt?: boolean;
    resolutionNotes?: boolean;
    loggedBy?: boolean;
    resolvedBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    originRequest?: boolean | Prisma.AssetMaintenance$originRequestArgs<ExtArgs>;
    reportedByEmployee?: boolean | Prisma.AssetMaintenance$reportedByEmployeeArgs<ExtArgs>;
    vendor?: boolean | Prisma.AssetMaintenance$vendorArgs<ExtArgs>;
    loggedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    resolvedByUser?: boolean | Prisma.AssetMaintenance$resolvedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["assetMaintenance"]>;
export type AssetMaintenanceSelectScalar = {
    id?: boolean;
    assetId?: boolean;
    originRequestId?: boolean;
    reportedByEmployeeId?: boolean;
    issueDescription?: boolean;
    status?: boolean;
    vendorId?: boolean;
    serviceCost?: boolean;
    reportedAt?: boolean;
    resolvedAt?: boolean;
    resolutionNotes?: boolean;
    loggedBy?: boolean;
    resolvedBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AssetMaintenanceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "assetId" | "originRequestId" | "reportedByEmployeeId" | "issueDescription" | "status" | "vendorId" | "serviceCost" | "reportedAt" | "resolvedAt" | "resolutionNotes" | "loggedBy" | "resolvedBy" | "createdAt" | "updatedAt", ExtArgs["result"]["assetMaintenance"]>;
export type AssetMaintenanceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    originRequest?: boolean | Prisma.AssetMaintenance$originRequestArgs<ExtArgs>;
    reportedByEmployee?: boolean | Prisma.AssetMaintenance$reportedByEmployeeArgs<ExtArgs>;
    vendor?: boolean | Prisma.AssetMaintenance$vendorArgs<ExtArgs>;
    loggedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    resolvedByUser?: boolean | Prisma.AssetMaintenance$resolvedByUserArgs<ExtArgs>;
};
export type AssetMaintenanceIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    originRequest?: boolean | Prisma.AssetMaintenance$originRequestArgs<ExtArgs>;
    reportedByEmployee?: boolean | Prisma.AssetMaintenance$reportedByEmployeeArgs<ExtArgs>;
    vendor?: boolean | Prisma.AssetMaintenance$vendorArgs<ExtArgs>;
    loggedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    resolvedByUser?: boolean | Prisma.AssetMaintenance$resolvedByUserArgs<ExtArgs>;
};
export type AssetMaintenanceIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    asset?: boolean | Prisma.AssetDefaultArgs<ExtArgs>;
    originRequest?: boolean | Prisma.AssetMaintenance$originRequestArgs<ExtArgs>;
    reportedByEmployee?: boolean | Prisma.AssetMaintenance$reportedByEmployeeArgs<ExtArgs>;
    vendor?: boolean | Prisma.AssetMaintenance$vendorArgs<ExtArgs>;
    loggedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    resolvedByUser?: boolean | Prisma.AssetMaintenance$resolvedByUserArgs<ExtArgs>;
};
export type $AssetMaintenancePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "AssetMaintenance";
    objects: {
        asset: Prisma.$AssetPayload<ExtArgs>;
        originRequest: Prisma.$AssetRequestPayload<ExtArgs> | null;
        reportedByEmployee: Prisma.$EmployeePayload<ExtArgs> | null;
        vendor: Prisma.$AssetVendorPayload<ExtArgs> | null;
        loggedByUser: Prisma.$UserPayload<ExtArgs>;
        resolvedByUser: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        assetId: string;
        originRequestId: string | null;
        reportedByEmployeeId: string | null;
        issueDescription: string;
        status: $Enums.AssetMaintenanceStatus;
        vendorId: string | null;
        serviceCost: runtime.Decimal | null;
        reportedAt: Date;
        resolvedAt: Date | null;
        resolutionNotes: string | null;
        loggedBy: string;
        resolvedBy: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["assetMaintenance"]>;
    composites: {};
};
export type AssetMaintenanceGetPayload<S extends boolean | null | undefined | AssetMaintenanceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload, S>;
export type AssetMaintenanceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AssetMaintenanceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AssetMaintenanceCountAggregateInputType | true;
};
export interface AssetMaintenanceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['AssetMaintenance'];
        meta: {
            name: 'AssetMaintenance';
        };
    };
    findUnique<T extends AssetMaintenanceFindUniqueArgs>(args: Prisma.SelectSubset<T, AssetMaintenanceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AssetMaintenanceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AssetMaintenanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AssetMaintenanceFindFirstArgs>(args?: Prisma.SelectSubset<T, AssetMaintenanceFindFirstArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AssetMaintenanceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AssetMaintenanceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AssetMaintenanceFindManyArgs>(args?: Prisma.SelectSubset<T, AssetMaintenanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AssetMaintenanceCreateArgs>(args: Prisma.SelectSubset<T, AssetMaintenanceCreateArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AssetMaintenanceCreateManyArgs>(args?: Prisma.SelectSubset<T, AssetMaintenanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AssetMaintenanceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AssetMaintenanceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AssetMaintenanceDeleteArgs>(args: Prisma.SelectSubset<T, AssetMaintenanceDeleteArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AssetMaintenanceUpdateArgs>(args: Prisma.SelectSubset<T, AssetMaintenanceUpdateArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AssetMaintenanceDeleteManyArgs>(args?: Prisma.SelectSubset<T, AssetMaintenanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AssetMaintenanceUpdateManyArgs>(args: Prisma.SelectSubset<T, AssetMaintenanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AssetMaintenanceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AssetMaintenanceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AssetMaintenanceUpsertArgs>(args: Prisma.SelectSubset<T, AssetMaintenanceUpsertArgs<ExtArgs>>): Prisma.Prisma__AssetMaintenanceClient<runtime.Types.Result.GetResult<Prisma.$AssetMaintenancePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AssetMaintenanceCountArgs>(args?: Prisma.Subset<T, AssetMaintenanceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AssetMaintenanceCountAggregateOutputType> : number>;
    aggregate<T extends AssetMaintenanceAggregateArgs>(args: Prisma.Subset<T, AssetMaintenanceAggregateArgs>): Prisma.PrismaPromise<GetAssetMaintenanceAggregateType<T>>;
    groupBy<T extends AssetMaintenanceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AssetMaintenanceGroupByArgs['orderBy'];
    } : {
        orderBy?: AssetMaintenanceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AssetMaintenanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssetMaintenanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AssetMaintenanceFieldRefs;
}
export interface Prisma__AssetMaintenanceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    asset<T extends Prisma.AssetDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetDefaultArgs<ExtArgs>>): Prisma.Prisma__AssetClient<runtime.Types.Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    originRequest<T extends Prisma.AssetMaintenance$originRequestArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetMaintenance$originRequestArgs<ExtArgs>>): Prisma.Prisma__AssetRequestClient<runtime.Types.Result.GetResult<Prisma.$AssetRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    reportedByEmployee<T extends Prisma.AssetMaintenance$reportedByEmployeeArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetMaintenance$reportedByEmployeeArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    vendor<T extends Prisma.AssetMaintenance$vendorArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetMaintenance$vendorArgs<ExtArgs>>): Prisma.Prisma__AssetVendorClient<runtime.Types.Result.GetResult<Prisma.$AssetVendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    loggedByUser<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    resolvedByUser<T extends Prisma.AssetMaintenance$resolvedByUserArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AssetMaintenance$resolvedByUserArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AssetMaintenanceFieldRefs {
    readonly id: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly assetId: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly originRequestId: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly reportedByEmployeeId: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly issueDescription: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly status: Prisma.FieldRef<"AssetMaintenance", 'AssetMaintenanceStatus'>;
    readonly vendorId: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly serviceCost: Prisma.FieldRef<"AssetMaintenance", 'Decimal'>;
    readonly reportedAt: Prisma.FieldRef<"AssetMaintenance", 'DateTime'>;
    readonly resolvedAt: Prisma.FieldRef<"AssetMaintenance", 'DateTime'>;
    readonly resolutionNotes: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly loggedBy: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly resolvedBy: Prisma.FieldRef<"AssetMaintenance", 'String'>;
    readonly createdAt: Prisma.FieldRef<"AssetMaintenance", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"AssetMaintenance", 'DateTime'>;
}
export type AssetMaintenanceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
    where: Prisma.AssetMaintenanceWhereUniqueInput;
};
export type AssetMaintenanceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
    where: Prisma.AssetMaintenanceWhereUniqueInput;
};
export type AssetMaintenanceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AssetMaintenanceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AssetMaintenanceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AssetMaintenanceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetMaintenanceCreateInput, Prisma.AssetMaintenanceUncheckedCreateInput>;
};
export type AssetMaintenanceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AssetMaintenanceCreateManyInput | Prisma.AssetMaintenanceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AssetMaintenanceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    data: Prisma.AssetMaintenanceCreateManyInput | Prisma.AssetMaintenanceCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AssetMaintenanceIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AssetMaintenanceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateInput, Prisma.AssetMaintenanceUncheckedUpdateInput>;
    where: Prisma.AssetMaintenanceWhereUniqueInput;
};
export type AssetMaintenanceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateManyMutationInput, Prisma.AssetMaintenanceUncheckedUpdateManyInput>;
    where?: Prisma.AssetMaintenanceWhereInput;
    limit?: number;
};
export type AssetMaintenanceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AssetMaintenanceUpdateManyMutationInput, Prisma.AssetMaintenanceUncheckedUpdateManyInput>;
    where?: Prisma.AssetMaintenanceWhereInput;
    limit?: number;
    include?: Prisma.AssetMaintenanceIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AssetMaintenanceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
    where: Prisma.AssetMaintenanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AssetMaintenanceCreateInput, Prisma.AssetMaintenanceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AssetMaintenanceUpdateInput, Prisma.AssetMaintenanceUncheckedUpdateInput>;
};
export type AssetMaintenanceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
    where: Prisma.AssetMaintenanceWhereUniqueInput;
};
export type AssetMaintenanceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AssetMaintenanceWhereInput;
    limit?: number;
};
export type AssetMaintenance$originRequestArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetRequestSelect<ExtArgs> | null;
    omit?: Prisma.AssetRequestOmit<ExtArgs> | null;
    include?: Prisma.AssetRequestInclude<ExtArgs> | null;
    where?: Prisma.AssetRequestWhereInput;
};
export type AssetMaintenance$reportedByEmployeeArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeOmit<ExtArgs> | null;
    include?: Prisma.EmployeeInclude<ExtArgs> | null;
    where?: Prisma.EmployeeWhereInput;
};
export type AssetMaintenance$vendorArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetVendorSelect<ExtArgs> | null;
    omit?: Prisma.AssetVendorOmit<ExtArgs> | null;
    include?: Prisma.AssetVendorInclude<ExtArgs> | null;
    where?: Prisma.AssetVendorWhereInput;
};
export type AssetMaintenance$resolvedByUserArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type AssetMaintenanceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AssetMaintenanceSelect<ExtArgs> | null;
    omit?: Prisma.AssetMaintenanceOmit<ExtArgs> | null;
    include?: Prisma.AssetMaintenanceInclude<ExtArgs> | null;
};
