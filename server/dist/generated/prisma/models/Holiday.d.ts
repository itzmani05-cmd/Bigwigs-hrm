import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type HolidayModel = runtime.Types.Result.DefaultSelection<Prisma.$HolidayPayload>;
export type AggregateHoliday = {
    _count: HolidayCountAggregateOutputType | null;
    _min: HolidayMinAggregateOutputType | null;
    _max: HolidayMaxAggregateOutputType | null;
};
export type HolidayMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    holidayDate: Date | null;
    holidayType: $Enums.HolidayType | null;
    isOptional: boolean | null;
    isActive: boolean | null;
    createdBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type HolidayMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    description: string | null;
    holidayDate: Date | null;
    holidayType: $Enums.HolidayType | null;
    isOptional: boolean | null;
    isActive: boolean | null;
    createdBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type HolidayCountAggregateOutputType = {
    id: number;
    name: number;
    description: number;
    holidayDate: number;
    holidayType: number;
    isOptional: number;
    isActive: number;
    createdBy: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type HolidayMinAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    holidayDate?: true;
    holidayType?: true;
    isOptional?: true;
    isActive?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type HolidayMaxAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    holidayDate?: true;
    holidayType?: true;
    isOptional?: true;
    isActive?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type HolidayCountAggregateInputType = {
    id?: true;
    name?: true;
    description?: true;
    holidayDate?: true;
    holidayType?: true;
    isOptional?: true;
    isActive?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type HolidayAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HolidayWhereInput;
    orderBy?: Prisma.HolidayOrderByWithRelationInput | Prisma.HolidayOrderByWithRelationInput[];
    cursor?: Prisma.HolidayWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | HolidayCountAggregateInputType;
    _min?: HolidayMinAggregateInputType;
    _max?: HolidayMaxAggregateInputType;
};
export type GetHolidayAggregateType<T extends HolidayAggregateArgs> = {
    [P in keyof T & keyof AggregateHoliday]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateHoliday[P]> : Prisma.GetScalarType<T[P], AggregateHoliday[P]>;
};
export type HolidayGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HolidayWhereInput;
    orderBy?: Prisma.HolidayOrderByWithAggregationInput | Prisma.HolidayOrderByWithAggregationInput[];
    by: Prisma.HolidayScalarFieldEnum[] | Prisma.HolidayScalarFieldEnum;
    having?: Prisma.HolidayScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: HolidayCountAggregateInputType | true;
    _min?: HolidayMinAggregateInputType;
    _max?: HolidayMaxAggregateInputType;
};
export type HolidayGroupByOutputType = {
    id: string;
    name: string;
    description: string | null;
    holidayDate: Date;
    holidayType: $Enums.HolidayType;
    isOptional: boolean;
    isActive: boolean;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    _count: HolidayCountAggregateOutputType | null;
    _min: HolidayMinAggregateOutputType | null;
    _max: HolidayMaxAggregateOutputType | null;
};
export type GetHolidayGroupByPayload<T extends HolidayGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<HolidayGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof HolidayGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], HolidayGroupByOutputType[P]> : Prisma.GetScalarType<T[P], HolidayGroupByOutputType[P]>;
}>>;
export type HolidayWhereInput = {
    AND?: Prisma.HolidayWhereInput | Prisma.HolidayWhereInput[];
    OR?: Prisma.HolidayWhereInput[];
    NOT?: Prisma.HolidayWhereInput | Prisma.HolidayWhereInput[];
    id?: Prisma.UuidFilter<"Holiday"> | string;
    name?: Prisma.StringFilter<"Holiday"> | string;
    description?: Prisma.StringNullableFilter<"Holiday"> | string | null;
    holidayDate?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFilter<"Holiday"> | $Enums.HolidayType;
    isOptional?: Prisma.BoolFilter<"Holiday"> | boolean;
    isActive?: Prisma.BoolFilter<"Holiday"> | boolean;
    createdBy?: Prisma.UuidFilter<"Holiday"> | string;
    createdAt?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
    createdByUser?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type HolidayOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    holidayDate?: Prisma.SortOrder;
    holidayType?: Prisma.SortOrder;
    isOptional?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    createdByUser?: Prisma.UserOrderByWithRelationInput;
};
export type HolidayWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.HolidayWhereInput | Prisma.HolidayWhereInput[];
    OR?: Prisma.HolidayWhereInput[];
    NOT?: Prisma.HolidayWhereInput | Prisma.HolidayWhereInput[];
    name?: Prisma.StringFilter<"Holiday"> | string;
    description?: Prisma.StringNullableFilter<"Holiday"> | string | null;
    holidayDate?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFilter<"Holiday"> | $Enums.HolidayType;
    isOptional?: Prisma.BoolFilter<"Holiday"> | boolean;
    isActive?: Prisma.BoolFilter<"Holiday"> | boolean;
    createdBy?: Prisma.UuidFilter<"Holiday"> | string;
    createdAt?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
    createdByUser?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type HolidayOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    holidayDate?: Prisma.SortOrder;
    holidayType?: Prisma.SortOrder;
    isOptional?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.HolidayCountOrderByAggregateInput;
    _max?: Prisma.HolidayMaxOrderByAggregateInput;
    _min?: Prisma.HolidayMinOrderByAggregateInput;
};
export type HolidayScalarWhereWithAggregatesInput = {
    AND?: Prisma.HolidayScalarWhereWithAggregatesInput | Prisma.HolidayScalarWhereWithAggregatesInput[];
    OR?: Prisma.HolidayScalarWhereWithAggregatesInput[];
    NOT?: Prisma.HolidayScalarWhereWithAggregatesInput | Prisma.HolidayScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Holiday"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Holiday"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Holiday"> | string | null;
    holidayDate?: Prisma.DateTimeWithAggregatesFilter<"Holiday"> | Date | string;
    holidayType?: Prisma.EnumHolidayTypeWithAggregatesFilter<"Holiday"> | $Enums.HolidayType;
    isOptional?: Prisma.BoolWithAggregatesFilter<"Holiday"> | boolean;
    isActive?: Prisma.BoolWithAggregatesFilter<"Holiday"> | boolean;
    createdBy?: Prisma.UuidWithAggregatesFilter<"Holiday"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Holiday"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Holiday"> | Date | string;
};
export type HolidayCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    holidayDate: Date | string;
    holidayType: $Enums.HolidayType;
    isOptional?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    createdByUser: Prisma.UserCreateNestedOneWithoutCreatedHolidaysInput;
};
export type HolidayUncheckedCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    holidayDate: Date | string;
    holidayType: $Enums.HolidayType;
    isOptional?: boolean;
    isActive?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type HolidayUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    holidayDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFieldUpdateOperationsInput | $Enums.HolidayType;
    isOptional?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    createdByUser?: Prisma.UserUpdateOneRequiredWithoutCreatedHolidaysNestedInput;
};
export type HolidayUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    holidayDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFieldUpdateOperationsInput | $Enums.HolidayType;
    isOptional?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type HolidayCreateManyInput = {
    id?: string;
    name: string;
    description?: string | null;
    holidayDate: Date | string;
    holidayType: $Enums.HolidayType;
    isOptional?: boolean;
    isActive?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type HolidayUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    holidayDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFieldUpdateOperationsInput | $Enums.HolidayType;
    isOptional?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type HolidayUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    holidayDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFieldUpdateOperationsInput | $Enums.HolidayType;
    isOptional?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type HolidayListRelationFilter = {
    every?: Prisma.HolidayWhereInput;
    some?: Prisma.HolidayWhereInput;
    none?: Prisma.HolidayWhereInput;
};
export type HolidayOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type HolidayCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    holidayDate?: Prisma.SortOrder;
    holidayType?: Prisma.SortOrder;
    isOptional?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type HolidayMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    holidayDate?: Prisma.SortOrder;
    holidayType?: Prisma.SortOrder;
    isOptional?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type HolidayMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    holidayDate?: Prisma.SortOrder;
    holidayType?: Prisma.SortOrder;
    isOptional?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type HolidayCreateNestedManyWithoutCreatedByUserInput = {
    create?: Prisma.XOR<Prisma.HolidayCreateWithoutCreatedByUserInput, Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput> | Prisma.HolidayCreateWithoutCreatedByUserInput[] | Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput[];
    connectOrCreate?: Prisma.HolidayCreateOrConnectWithoutCreatedByUserInput | Prisma.HolidayCreateOrConnectWithoutCreatedByUserInput[];
    createMany?: Prisma.HolidayCreateManyCreatedByUserInputEnvelope;
    connect?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
};
export type HolidayUncheckedCreateNestedManyWithoutCreatedByUserInput = {
    create?: Prisma.XOR<Prisma.HolidayCreateWithoutCreatedByUserInput, Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput> | Prisma.HolidayCreateWithoutCreatedByUserInput[] | Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput[];
    connectOrCreate?: Prisma.HolidayCreateOrConnectWithoutCreatedByUserInput | Prisma.HolidayCreateOrConnectWithoutCreatedByUserInput[];
    createMany?: Prisma.HolidayCreateManyCreatedByUserInputEnvelope;
    connect?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
};
export type HolidayUpdateManyWithoutCreatedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.HolidayCreateWithoutCreatedByUserInput, Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput> | Prisma.HolidayCreateWithoutCreatedByUserInput[] | Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput[];
    connectOrCreate?: Prisma.HolidayCreateOrConnectWithoutCreatedByUserInput | Prisma.HolidayCreateOrConnectWithoutCreatedByUserInput[];
    upsert?: Prisma.HolidayUpsertWithWhereUniqueWithoutCreatedByUserInput | Prisma.HolidayUpsertWithWhereUniqueWithoutCreatedByUserInput[];
    createMany?: Prisma.HolidayCreateManyCreatedByUserInputEnvelope;
    set?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
    disconnect?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
    delete?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
    connect?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
    update?: Prisma.HolidayUpdateWithWhereUniqueWithoutCreatedByUserInput | Prisma.HolidayUpdateWithWhereUniqueWithoutCreatedByUserInput[];
    updateMany?: Prisma.HolidayUpdateManyWithWhereWithoutCreatedByUserInput | Prisma.HolidayUpdateManyWithWhereWithoutCreatedByUserInput[];
    deleteMany?: Prisma.HolidayScalarWhereInput | Prisma.HolidayScalarWhereInput[];
};
export type HolidayUncheckedUpdateManyWithoutCreatedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.HolidayCreateWithoutCreatedByUserInput, Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput> | Prisma.HolidayCreateWithoutCreatedByUserInput[] | Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput[];
    connectOrCreate?: Prisma.HolidayCreateOrConnectWithoutCreatedByUserInput | Prisma.HolidayCreateOrConnectWithoutCreatedByUserInput[];
    upsert?: Prisma.HolidayUpsertWithWhereUniqueWithoutCreatedByUserInput | Prisma.HolidayUpsertWithWhereUniqueWithoutCreatedByUserInput[];
    createMany?: Prisma.HolidayCreateManyCreatedByUserInputEnvelope;
    set?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
    disconnect?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
    delete?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
    connect?: Prisma.HolidayWhereUniqueInput | Prisma.HolidayWhereUniqueInput[];
    update?: Prisma.HolidayUpdateWithWhereUniqueWithoutCreatedByUserInput | Prisma.HolidayUpdateWithWhereUniqueWithoutCreatedByUserInput[];
    updateMany?: Prisma.HolidayUpdateManyWithWhereWithoutCreatedByUserInput | Prisma.HolidayUpdateManyWithWhereWithoutCreatedByUserInput[];
    deleteMany?: Prisma.HolidayScalarWhereInput | Prisma.HolidayScalarWhereInput[];
};
export type EnumHolidayTypeFieldUpdateOperationsInput = {
    set?: $Enums.HolidayType;
};
export type HolidayCreateWithoutCreatedByUserInput = {
    id?: string;
    name: string;
    description?: string | null;
    holidayDate: Date | string;
    holidayType: $Enums.HolidayType;
    isOptional?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type HolidayUncheckedCreateWithoutCreatedByUserInput = {
    id?: string;
    name: string;
    description?: string | null;
    holidayDate: Date | string;
    holidayType: $Enums.HolidayType;
    isOptional?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type HolidayCreateOrConnectWithoutCreatedByUserInput = {
    where: Prisma.HolidayWhereUniqueInput;
    create: Prisma.XOR<Prisma.HolidayCreateWithoutCreatedByUserInput, Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput>;
};
export type HolidayCreateManyCreatedByUserInputEnvelope = {
    data: Prisma.HolidayCreateManyCreatedByUserInput | Prisma.HolidayCreateManyCreatedByUserInput[];
    skipDuplicates?: boolean;
};
export type HolidayUpsertWithWhereUniqueWithoutCreatedByUserInput = {
    where: Prisma.HolidayWhereUniqueInput;
    update: Prisma.XOR<Prisma.HolidayUpdateWithoutCreatedByUserInput, Prisma.HolidayUncheckedUpdateWithoutCreatedByUserInput>;
    create: Prisma.XOR<Prisma.HolidayCreateWithoutCreatedByUserInput, Prisma.HolidayUncheckedCreateWithoutCreatedByUserInput>;
};
export type HolidayUpdateWithWhereUniqueWithoutCreatedByUserInput = {
    where: Prisma.HolidayWhereUniqueInput;
    data: Prisma.XOR<Prisma.HolidayUpdateWithoutCreatedByUserInput, Prisma.HolidayUncheckedUpdateWithoutCreatedByUserInput>;
};
export type HolidayUpdateManyWithWhereWithoutCreatedByUserInput = {
    where: Prisma.HolidayScalarWhereInput;
    data: Prisma.XOR<Prisma.HolidayUpdateManyMutationInput, Prisma.HolidayUncheckedUpdateManyWithoutCreatedByUserInput>;
};
export type HolidayScalarWhereInput = {
    AND?: Prisma.HolidayScalarWhereInput | Prisma.HolidayScalarWhereInput[];
    OR?: Prisma.HolidayScalarWhereInput[];
    NOT?: Prisma.HolidayScalarWhereInput | Prisma.HolidayScalarWhereInput[];
    id?: Prisma.UuidFilter<"Holiday"> | string;
    name?: Prisma.StringFilter<"Holiday"> | string;
    description?: Prisma.StringNullableFilter<"Holiday"> | string | null;
    holidayDate?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFilter<"Holiday"> | $Enums.HolidayType;
    isOptional?: Prisma.BoolFilter<"Holiday"> | boolean;
    isActive?: Prisma.BoolFilter<"Holiday"> | boolean;
    createdBy?: Prisma.UuidFilter<"Holiday"> | string;
    createdAt?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Holiday"> | Date | string;
};
export type HolidayCreateManyCreatedByUserInput = {
    id?: string;
    name: string;
    description?: string | null;
    holidayDate: Date | string;
    holidayType: $Enums.HolidayType;
    isOptional?: boolean;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type HolidayUpdateWithoutCreatedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    holidayDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFieldUpdateOperationsInput | $Enums.HolidayType;
    isOptional?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type HolidayUncheckedUpdateWithoutCreatedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    holidayDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFieldUpdateOperationsInput | $Enums.HolidayType;
    isOptional?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type HolidayUncheckedUpdateManyWithoutCreatedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    holidayDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    holidayType?: Prisma.EnumHolidayTypeFieldUpdateOperationsInput | $Enums.HolidayType;
    isOptional?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type HolidaySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    holidayDate?: boolean;
    holidayType?: boolean;
    isOptional?: boolean;
    isActive?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    createdByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["holiday"]>;
export type HolidaySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    holidayDate?: boolean;
    holidayType?: boolean;
    isOptional?: boolean;
    isActive?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    createdByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["holiday"]>;
export type HolidaySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    description?: boolean;
    holidayDate?: boolean;
    holidayType?: boolean;
    isOptional?: boolean;
    isActive?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    createdByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["holiday"]>;
export type HolidaySelectScalar = {
    id?: boolean;
    name?: boolean;
    description?: boolean;
    holidayDate?: boolean;
    holidayType?: boolean;
    isOptional?: boolean;
    isActive?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type HolidayOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "description" | "holidayDate" | "holidayType" | "isOptional" | "isActive" | "createdBy" | "createdAt" | "updatedAt", ExtArgs["result"]["holiday"]>;
export type HolidayInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type HolidayIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type HolidayIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $HolidayPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Holiday";
    objects: {
        createdByUser: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        description: string | null;
        holidayDate: Date;
        holidayType: $Enums.HolidayType;
        isOptional: boolean;
        isActive: boolean;
        createdBy: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["holiday"]>;
    composites: {};
};
export type HolidayGetPayload<S extends boolean | null | undefined | HolidayDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$HolidayPayload, S>;
export type HolidayCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<HolidayFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: HolidayCountAggregateInputType | true;
};
export interface HolidayDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Holiday'];
        meta: {
            name: 'Holiday';
        };
    };
    findUnique<T extends HolidayFindUniqueArgs>(args: Prisma.SelectSubset<T, HolidayFindUniqueArgs<ExtArgs>>): Prisma.Prisma__HolidayClient<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends HolidayFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, HolidayFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__HolidayClient<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends HolidayFindFirstArgs>(args?: Prisma.SelectSubset<T, HolidayFindFirstArgs<ExtArgs>>): Prisma.Prisma__HolidayClient<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends HolidayFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, HolidayFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__HolidayClient<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends HolidayFindManyArgs>(args?: Prisma.SelectSubset<T, HolidayFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends HolidayCreateArgs>(args: Prisma.SelectSubset<T, HolidayCreateArgs<ExtArgs>>): Prisma.Prisma__HolidayClient<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends HolidayCreateManyArgs>(args?: Prisma.SelectSubset<T, HolidayCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends HolidayCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, HolidayCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends HolidayDeleteArgs>(args: Prisma.SelectSubset<T, HolidayDeleteArgs<ExtArgs>>): Prisma.Prisma__HolidayClient<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends HolidayUpdateArgs>(args: Prisma.SelectSubset<T, HolidayUpdateArgs<ExtArgs>>): Prisma.Prisma__HolidayClient<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends HolidayDeleteManyArgs>(args?: Prisma.SelectSubset<T, HolidayDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends HolidayUpdateManyArgs>(args: Prisma.SelectSubset<T, HolidayUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends HolidayUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, HolidayUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends HolidayUpsertArgs>(args: Prisma.SelectSubset<T, HolidayUpsertArgs<ExtArgs>>): Prisma.Prisma__HolidayClient<runtime.Types.Result.GetResult<Prisma.$HolidayPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends HolidayCountArgs>(args?: Prisma.Subset<T, HolidayCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], HolidayCountAggregateOutputType> : number>;
    aggregate<T extends HolidayAggregateArgs>(args: Prisma.Subset<T, HolidayAggregateArgs>): Prisma.PrismaPromise<GetHolidayAggregateType<T>>;
    groupBy<T extends HolidayGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: HolidayGroupByArgs['orderBy'];
    } : {
        orderBy?: HolidayGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, HolidayGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetHolidayGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: HolidayFieldRefs;
}
export interface Prisma__HolidayClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    createdByUser<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface HolidayFieldRefs {
    readonly id: Prisma.FieldRef<"Holiday", 'String'>;
    readonly name: Prisma.FieldRef<"Holiday", 'String'>;
    readonly description: Prisma.FieldRef<"Holiday", 'String'>;
    readonly holidayDate: Prisma.FieldRef<"Holiday", 'DateTime'>;
    readonly holidayType: Prisma.FieldRef<"Holiday", 'HolidayType'>;
    readonly isOptional: Prisma.FieldRef<"Holiday", 'Boolean'>;
    readonly isActive: Prisma.FieldRef<"Holiday", 'Boolean'>;
    readonly createdBy: Prisma.FieldRef<"Holiday", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Holiday", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Holiday", 'DateTime'>;
}
export type HolidayFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    where: Prisma.HolidayWhereUniqueInput;
};
export type HolidayFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    where: Prisma.HolidayWhereUniqueInput;
};
export type HolidayFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    where?: Prisma.HolidayWhereInput;
    orderBy?: Prisma.HolidayOrderByWithRelationInput | Prisma.HolidayOrderByWithRelationInput[];
    cursor?: Prisma.HolidayWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.HolidayScalarFieldEnum | Prisma.HolidayScalarFieldEnum[];
};
export type HolidayFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    where?: Prisma.HolidayWhereInput;
    orderBy?: Prisma.HolidayOrderByWithRelationInput | Prisma.HolidayOrderByWithRelationInput[];
    cursor?: Prisma.HolidayWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.HolidayScalarFieldEnum | Prisma.HolidayScalarFieldEnum[];
};
export type HolidayFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    where?: Prisma.HolidayWhereInput;
    orderBy?: Prisma.HolidayOrderByWithRelationInput | Prisma.HolidayOrderByWithRelationInput[];
    cursor?: Prisma.HolidayWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.HolidayScalarFieldEnum | Prisma.HolidayScalarFieldEnum[];
};
export type HolidayCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.HolidayCreateInput, Prisma.HolidayUncheckedCreateInput>;
};
export type HolidayCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.HolidayCreateManyInput | Prisma.HolidayCreateManyInput[];
    skipDuplicates?: boolean;
};
export type HolidayCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    data: Prisma.HolidayCreateManyInput | Prisma.HolidayCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.HolidayIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type HolidayUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.HolidayUpdateInput, Prisma.HolidayUncheckedUpdateInput>;
    where: Prisma.HolidayWhereUniqueInput;
};
export type HolidayUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.HolidayUpdateManyMutationInput, Prisma.HolidayUncheckedUpdateManyInput>;
    where?: Prisma.HolidayWhereInput;
    limit?: number;
};
export type HolidayUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.HolidayUpdateManyMutationInput, Prisma.HolidayUncheckedUpdateManyInput>;
    where?: Prisma.HolidayWhereInput;
    limit?: number;
    include?: Prisma.HolidayIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type HolidayUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    where: Prisma.HolidayWhereUniqueInput;
    create: Prisma.XOR<Prisma.HolidayCreateInput, Prisma.HolidayUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.HolidayUpdateInput, Prisma.HolidayUncheckedUpdateInput>;
};
export type HolidayDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
    where: Prisma.HolidayWhereUniqueInput;
};
export type HolidayDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HolidayWhereInput;
    limit?: number;
};
export type HolidayDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.HolidaySelect<ExtArgs> | null;
    omit?: Prisma.HolidayOmit<ExtArgs> | null;
    include?: Prisma.HolidayInclude<ExtArgs> | null;
};
