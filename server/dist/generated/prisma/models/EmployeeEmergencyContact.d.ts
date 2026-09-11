import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EmployeeEmergencyContactModel = runtime.Types.Result.DefaultSelection<Prisma.$EmployeeEmergencyContactPayload>;
export type AggregateEmployeeEmergencyContact = {
    _count: EmployeeEmergencyContactCountAggregateOutputType | null;
    _min: EmployeeEmergencyContactMinAggregateOutputType | null;
    _max: EmployeeEmergencyContactMaxAggregateOutputType | null;
};
export type EmployeeEmergencyContactMinAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    name: string | null;
    relationship: string | null;
    phone: string | null;
    alternatePhone: string | null;
    address: string | null;
    isPrimary: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type EmployeeEmergencyContactMaxAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    name: string | null;
    relationship: string | null;
    phone: string | null;
    alternatePhone: string | null;
    address: string | null;
    isPrimary: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type EmployeeEmergencyContactCountAggregateOutputType = {
    id: number;
    employeeId: number;
    name: number;
    relationship: number;
    phone: number;
    alternatePhone: number;
    address: number;
    isPrimary: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type EmployeeEmergencyContactMinAggregateInputType = {
    id?: true;
    employeeId?: true;
    name?: true;
    relationship?: true;
    phone?: true;
    alternatePhone?: true;
    address?: true;
    isPrimary?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type EmployeeEmergencyContactMaxAggregateInputType = {
    id?: true;
    employeeId?: true;
    name?: true;
    relationship?: true;
    phone?: true;
    alternatePhone?: true;
    address?: true;
    isPrimary?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type EmployeeEmergencyContactCountAggregateInputType = {
    id?: true;
    employeeId?: true;
    name?: true;
    relationship?: true;
    phone?: true;
    alternatePhone?: true;
    address?: true;
    isPrimary?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type EmployeeEmergencyContactAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeEmergencyContactWhereInput;
    orderBy?: Prisma.EmployeeEmergencyContactOrderByWithRelationInput | Prisma.EmployeeEmergencyContactOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeEmergencyContactWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EmployeeEmergencyContactCountAggregateInputType;
    _min?: EmployeeEmergencyContactMinAggregateInputType;
    _max?: EmployeeEmergencyContactMaxAggregateInputType;
};
export type GetEmployeeEmergencyContactAggregateType<T extends EmployeeEmergencyContactAggregateArgs> = {
    [P in keyof T & keyof AggregateEmployeeEmergencyContact]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEmployeeEmergencyContact[P]> : Prisma.GetScalarType<T[P], AggregateEmployeeEmergencyContact[P]>;
};
export type EmployeeEmergencyContactGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeEmergencyContactWhereInput;
    orderBy?: Prisma.EmployeeEmergencyContactOrderByWithAggregationInput | Prisma.EmployeeEmergencyContactOrderByWithAggregationInput[];
    by: Prisma.EmployeeEmergencyContactScalarFieldEnum[] | Prisma.EmployeeEmergencyContactScalarFieldEnum;
    having?: Prisma.EmployeeEmergencyContactScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EmployeeEmergencyContactCountAggregateInputType | true;
    _min?: EmployeeEmergencyContactMinAggregateInputType;
    _max?: EmployeeEmergencyContactMaxAggregateInputType;
};
export type EmployeeEmergencyContactGroupByOutputType = {
    id: string;
    employeeId: string;
    name: string;
    relationship: string;
    phone: string;
    alternatePhone: string | null;
    address: string | null;
    isPrimary: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: EmployeeEmergencyContactCountAggregateOutputType | null;
    _min: EmployeeEmergencyContactMinAggregateOutputType | null;
    _max: EmployeeEmergencyContactMaxAggregateOutputType | null;
};
export type GetEmployeeEmergencyContactGroupByPayload<T extends EmployeeEmergencyContactGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EmployeeEmergencyContactGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EmployeeEmergencyContactGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EmployeeEmergencyContactGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EmployeeEmergencyContactGroupByOutputType[P]>;
}>>;
export type EmployeeEmergencyContactWhereInput = {
    AND?: Prisma.EmployeeEmergencyContactWhereInput | Prisma.EmployeeEmergencyContactWhereInput[];
    OR?: Prisma.EmployeeEmergencyContactWhereInput[];
    NOT?: Prisma.EmployeeEmergencyContactWhereInput | Prisma.EmployeeEmergencyContactWhereInput[];
    id?: Prisma.UuidFilter<"EmployeeEmergencyContact"> | string;
    employeeId?: Prisma.UuidFilter<"EmployeeEmergencyContact"> | string;
    name?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    relationship?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    phone?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    alternatePhone?: Prisma.StringNullableFilter<"EmployeeEmergencyContact"> | string | null;
    address?: Prisma.StringNullableFilter<"EmployeeEmergencyContact"> | string | null;
    isPrimary?: Prisma.BoolFilter<"EmployeeEmergencyContact"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeEmergencyContact"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeEmergencyContact"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
};
export type EmployeeEmergencyContactOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    alternatePhone?: Prisma.SortOrderInput | Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
};
export type EmployeeEmergencyContactWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.EmployeeEmergencyContactWhereInput | Prisma.EmployeeEmergencyContactWhereInput[];
    OR?: Prisma.EmployeeEmergencyContactWhereInput[];
    NOT?: Prisma.EmployeeEmergencyContactWhereInput | Prisma.EmployeeEmergencyContactWhereInput[];
    employeeId?: Prisma.UuidFilter<"EmployeeEmergencyContact"> | string;
    name?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    relationship?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    phone?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    alternatePhone?: Prisma.StringNullableFilter<"EmployeeEmergencyContact"> | string | null;
    address?: Prisma.StringNullableFilter<"EmployeeEmergencyContact"> | string | null;
    isPrimary?: Prisma.BoolFilter<"EmployeeEmergencyContact"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeEmergencyContact"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeEmergencyContact"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
}, "id">;
export type EmployeeEmergencyContactOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    alternatePhone?: Prisma.SortOrderInput | Prisma.SortOrder;
    address?: Prisma.SortOrderInput | Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.EmployeeEmergencyContactCountOrderByAggregateInput;
    _max?: Prisma.EmployeeEmergencyContactMaxOrderByAggregateInput;
    _min?: Prisma.EmployeeEmergencyContactMinOrderByAggregateInput;
};
export type EmployeeEmergencyContactScalarWhereWithAggregatesInput = {
    AND?: Prisma.EmployeeEmergencyContactScalarWhereWithAggregatesInput | Prisma.EmployeeEmergencyContactScalarWhereWithAggregatesInput[];
    OR?: Prisma.EmployeeEmergencyContactScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EmployeeEmergencyContactScalarWhereWithAggregatesInput | Prisma.EmployeeEmergencyContactScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"EmployeeEmergencyContact"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"EmployeeEmergencyContact"> | string;
    name?: Prisma.StringWithAggregatesFilter<"EmployeeEmergencyContact"> | string;
    relationship?: Prisma.StringWithAggregatesFilter<"EmployeeEmergencyContact"> | string;
    phone?: Prisma.StringWithAggregatesFilter<"EmployeeEmergencyContact"> | string;
    alternatePhone?: Prisma.StringNullableWithAggregatesFilter<"EmployeeEmergencyContact"> | string | null;
    address?: Prisma.StringNullableWithAggregatesFilter<"EmployeeEmergencyContact"> | string | null;
    isPrimary?: Prisma.BoolWithAggregatesFilter<"EmployeeEmergencyContact"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeEmergencyContact"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeEmergencyContact"> | Date | string;
};
export type EmployeeEmergencyContactCreateInput = {
    id?: string;
    name: string;
    relationship: string;
    phone: string;
    alternatePhone?: string | null;
    address?: string | null;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutEmergencyContactsInput;
};
export type EmployeeEmergencyContactUncheckedCreateInput = {
    id?: string;
    employeeId: string;
    name: string;
    relationship: string;
    phone: string;
    alternatePhone?: string | null;
    address?: string | null;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeEmergencyContactUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    alternatePhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutEmergencyContactsNestedInput;
};
export type EmployeeEmergencyContactUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    alternatePhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeEmergencyContactCreateManyInput = {
    id?: string;
    employeeId: string;
    name: string;
    relationship: string;
    phone: string;
    alternatePhone?: string | null;
    address?: string | null;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeEmergencyContactUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    alternatePhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeEmergencyContactUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    alternatePhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeEmergencyContactListRelationFilter = {
    every?: Prisma.EmployeeEmergencyContactWhereInput;
    some?: Prisma.EmployeeEmergencyContactWhereInput;
    none?: Prisma.EmployeeEmergencyContactWhereInput;
};
export type EmployeeEmergencyContactOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EmployeeEmergencyContactCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    alternatePhone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeEmergencyContactMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    alternatePhone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeEmergencyContactMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    relationship?: Prisma.SortOrder;
    phone?: Prisma.SortOrder;
    alternatePhone?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    isPrimary?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeEmergencyContactCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput, Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput[] | Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeEmergencyContactCreateManyEmployeeInputEnvelope;
    connect?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
};
export type EmployeeEmergencyContactUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput, Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput[] | Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeEmergencyContactCreateManyEmployeeInputEnvelope;
    connect?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
};
export type EmployeeEmergencyContactUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput, Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput[] | Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.EmployeeEmergencyContactUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeEmergencyContactUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeEmergencyContactCreateManyEmployeeInputEnvelope;
    set?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
    disconnect?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
    delete?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
    connect?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
    update?: Prisma.EmployeeEmergencyContactUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeEmergencyContactUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.EmployeeEmergencyContactUpdateManyWithWhereWithoutEmployeeInput | Prisma.EmployeeEmergencyContactUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.EmployeeEmergencyContactScalarWhereInput | Prisma.EmployeeEmergencyContactScalarWhereInput[];
};
export type EmployeeEmergencyContactUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput, Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput[] | Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.EmployeeEmergencyContactUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeEmergencyContactUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeEmergencyContactCreateManyEmployeeInputEnvelope;
    set?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
    disconnect?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
    delete?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
    connect?: Prisma.EmployeeEmergencyContactWhereUniqueInput | Prisma.EmployeeEmergencyContactWhereUniqueInput[];
    update?: Prisma.EmployeeEmergencyContactUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeEmergencyContactUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.EmployeeEmergencyContactUpdateManyWithWhereWithoutEmployeeInput | Prisma.EmployeeEmergencyContactUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.EmployeeEmergencyContactScalarWhereInput | Prisma.EmployeeEmergencyContactScalarWhereInput[];
};
export type EmployeeEmergencyContactCreateWithoutEmployeeInput = {
    id?: string;
    name: string;
    relationship: string;
    phone: string;
    alternatePhone?: string | null;
    address?: string | null;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    name: string;
    relationship: string;
    phone: string;
    alternatePhone?: string | null;
    address?: string | null;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeEmergencyContactCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.EmployeeEmergencyContactWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput, Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput>;
};
export type EmployeeEmergencyContactCreateManyEmployeeInputEnvelope = {
    data: Prisma.EmployeeEmergencyContactCreateManyEmployeeInput | Prisma.EmployeeEmergencyContactCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type EmployeeEmergencyContactUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.EmployeeEmergencyContactWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeEmergencyContactUpdateWithoutEmployeeInput, Prisma.EmployeeEmergencyContactUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.EmployeeEmergencyContactCreateWithoutEmployeeInput, Prisma.EmployeeEmergencyContactUncheckedCreateWithoutEmployeeInput>;
};
export type EmployeeEmergencyContactUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.EmployeeEmergencyContactWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeEmergencyContactUpdateWithoutEmployeeInput, Prisma.EmployeeEmergencyContactUncheckedUpdateWithoutEmployeeInput>;
};
export type EmployeeEmergencyContactUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.EmployeeEmergencyContactScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeEmergencyContactUpdateManyMutationInput, Prisma.EmployeeEmergencyContactUncheckedUpdateManyWithoutEmployeeInput>;
};
export type EmployeeEmergencyContactScalarWhereInput = {
    AND?: Prisma.EmployeeEmergencyContactScalarWhereInput | Prisma.EmployeeEmergencyContactScalarWhereInput[];
    OR?: Prisma.EmployeeEmergencyContactScalarWhereInput[];
    NOT?: Prisma.EmployeeEmergencyContactScalarWhereInput | Prisma.EmployeeEmergencyContactScalarWhereInput[];
    id?: Prisma.UuidFilter<"EmployeeEmergencyContact"> | string;
    employeeId?: Prisma.UuidFilter<"EmployeeEmergencyContact"> | string;
    name?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    relationship?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    phone?: Prisma.StringFilter<"EmployeeEmergencyContact"> | string;
    alternatePhone?: Prisma.StringNullableFilter<"EmployeeEmergencyContact"> | string | null;
    address?: Prisma.StringNullableFilter<"EmployeeEmergencyContact"> | string | null;
    isPrimary?: Prisma.BoolFilter<"EmployeeEmergencyContact"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"EmployeeEmergencyContact"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeEmergencyContact"> | Date | string;
};
export type EmployeeEmergencyContactCreateManyEmployeeInput = {
    id?: string;
    name: string;
    relationship: string;
    phone: string;
    alternatePhone?: string | null;
    address?: string | null;
    isPrimary?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeEmergencyContactUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    alternatePhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeEmergencyContactUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    alternatePhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeEmergencyContactUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    relationship?: Prisma.StringFieldUpdateOperationsInput | string;
    phone?: Prisma.StringFieldUpdateOperationsInput | string;
    alternatePhone?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    address?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isPrimary?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeEmergencyContactSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    name?: boolean;
    relationship?: boolean;
    phone?: boolean;
    alternatePhone?: boolean;
    address?: boolean;
    isPrimary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["employeeEmergencyContact"]>;
export type EmployeeEmergencyContactSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    name?: boolean;
    relationship?: boolean;
    phone?: boolean;
    alternatePhone?: boolean;
    address?: boolean;
    isPrimary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["employeeEmergencyContact"]>;
export type EmployeeEmergencyContactSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    name?: boolean;
    relationship?: boolean;
    phone?: boolean;
    alternatePhone?: boolean;
    address?: boolean;
    isPrimary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["employeeEmergencyContact"]>;
export type EmployeeEmergencyContactSelectScalar = {
    id?: boolean;
    employeeId?: boolean;
    name?: boolean;
    relationship?: boolean;
    phone?: boolean;
    alternatePhone?: boolean;
    address?: boolean;
    isPrimary?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type EmployeeEmergencyContactOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeId" | "name" | "relationship" | "phone" | "alternatePhone" | "address" | "isPrimary" | "createdAt" | "updatedAt", ExtArgs["result"]["employeeEmergencyContact"]>;
export type EmployeeEmergencyContactInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type EmployeeEmergencyContactIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type EmployeeEmergencyContactIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type $EmployeeEmergencyContactPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EmployeeEmergencyContact";
    objects: {
        employee: Prisma.$EmployeePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeId: string;
        name: string;
        relationship: string;
        phone: string;
        alternatePhone: string | null;
        address: string | null;
        isPrimary: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["employeeEmergencyContact"]>;
    composites: {};
};
export type EmployeeEmergencyContactGetPayload<S extends boolean | null | undefined | EmployeeEmergencyContactDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload, S>;
export type EmployeeEmergencyContactCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EmployeeEmergencyContactFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EmployeeEmergencyContactCountAggregateInputType | true;
};
export interface EmployeeEmergencyContactDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EmployeeEmergencyContact'];
        meta: {
            name: 'EmployeeEmergencyContact';
        };
    };
    findUnique<T extends EmployeeEmergencyContactFindUniqueArgs>(args: Prisma.SelectSubset<T, EmployeeEmergencyContactFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EmployeeEmergencyContactClient<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EmployeeEmergencyContactFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EmployeeEmergencyContactFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmployeeEmergencyContactClient<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EmployeeEmergencyContactFindFirstArgs>(args?: Prisma.SelectSubset<T, EmployeeEmergencyContactFindFirstArgs<ExtArgs>>): Prisma.Prisma__EmployeeEmergencyContactClient<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EmployeeEmergencyContactFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EmployeeEmergencyContactFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmployeeEmergencyContactClient<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EmployeeEmergencyContactFindManyArgs>(args?: Prisma.SelectSubset<T, EmployeeEmergencyContactFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EmployeeEmergencyContactCreateArgs>(args: Prisma.SelectSubset<T, EmployeeEmergencyContactCreateArgs<ExtArgs>>): Prisma.Prisma__EmployeeEmergencyContactClient<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EmployeeEmergencyContactCreateManyArgs>(args?: Prisma.SelectSubset<T, EmployeeEmergencyContactCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EmployeeEmergencyContactCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EmployeeEmergencyContactCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EmployeeEmergencyContactDeleteArgs>(args: Prisma.SelectSubset<T, EmployeeEmergencyContactDeleteArgs<ExtArgs>>): Prisma.Prisma__EmployeeEmergencyContactClient<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EmployeeEmergencyContactUpdateArgs>(args: Prisma.SelectSubset<T, EmployeeEmergencyContactUpdateArgs<ExtArgs>>): Prisma.Prisma__EmployeeEmergencyContactClient<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EmployeeEmergencyContactDeleteManyArgs>(args?: Prisma.SelectSubset<T, EmployeeEmergencyContactDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EmployeeEmergencyContactUpdateManyArgs>(args: Prisma.SelectSubset<T, EmployeeEmergencyContactUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EmployeeEmergencyContactUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EmployeeEmergencyContactUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EmployeeEmergencyContactUpsertArgs>(args: Prisma.SelectSubset<T, EmployeeEmergencyContactUpsertArgs<ExtArgs>>): Prisma.Prisma__EmployeeEmergencyContactClient<runtime.Types.Result.GetResult<Prisma.$EmployeeEmergencyContactPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EmployeeEmergencyContactCountArgs>(args?: Prisma.Subset<T, EmployeeEmergencyContactCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EmployeeEmergencyContactCountAggregateOutputType> : number>;
    aggregate<T extends EmployeeEmergencyContactAggregateArgs>(args: Prisma.Subset<T, EmployeeEmergencyContactAggregateArgs>): Prisma.PrismaPromise<GetEmployeeEmergencyContactAggregateType<T>>;
    groupBy<T extends EmployeeEmergencyContactGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EmployeeEmergencyContactGroupByArgs['orderBy'];
    } : {
        orderBy?: EmployeeEmergencyContactGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EmployeeEmergencyContactGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmployeeEmergencyContactGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EmployeeEmergencyContactFieldRefs;
}
export interface Prisma__EmployeeEmergencyContactClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EmployeeEmergencyContactFieldRefs {
    readonly id: Prisma.FieldRef<"EmployeeEmergencyContact", 'String'>;
    readonly employeeId: Prisma.FieldRef<"EmployeeEmergencyContact", 'String'>;
    readonly name: Prisma.FieldRef<"EmployeeEmergencyContact", 'String'>;
    readonly relationship: Prisma.FieldRef<"EmployeeEmergencyContact", 'String'>;
    readonly phone: Prisma.FieldRef<"EmployeeEmergencyContact", 'String'>;
    readonly alternatePhone: Prisma.FieldRef<"EmployeeEmergencyContact", 'String'>;
    readonly address: Prisma.FieldRef<"EmployeeEmergencyContact", 'String'>;
    readonly isPrimary: Prisma.FieldRef<"EmployeeEmergencyContact", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"EmployeeEmergencyContact", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"EmployeeEmergencyContact", 'DateTime'>;
}
export type EmployeeEmergencyContactFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    where: Prisma.EmployeeEmergencyContactWhereUniqueInput;
};
export type EmployeeEmergencyContactFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    where: Prisma.EmployeeEmergencyContactWhereUniqueInput;
};
export type EmployeeEmergencyContactFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    where?: Prisma.EmployeeEmergencyContactWhereInput;
    orderBy?: Prisma.EmployeeEmergencyContactOrderByWithRelationInput | Prisma.EmployeeEmergencyContactOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeEmergencyContactWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeEmergencyContactScalarFieldEnum | Prisma.EmployeeEmergencyContactScalarFieldEnum[];
};
export type EmployeeEmergencyContactFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    where?: Prisma.EmployeeEmergencyContactWhereInput;
    orderBy?: Prisma.EmployeeEmergencyContactOrderByWithRelationInput | Prisma.EmployeeEmergencyContactOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeEmergencyContactWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeEmergencyContactScalarFieldEnum | Prisma.EmployeeEmergencyContactScalarFieldEnum[];
};
export type EmployeeEmergencyContactFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    where?: Prisma.EmployeeEmergencyContactWhereInput;
    orderBy?: Prisma.EmployeeEmergencyContactOrderByWithRelationInput | Prisma.EmployeeEmergencyContactOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeEmergencyContactWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeEmergencyContactScalarFieldEnum | Prisma.EmployeeEmergencyContactScalarFieldEnum[];
};
export type EmployeeEmergencyContactCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeEmergencyContactCreateInput, Prisma.EmployeeEmergencyContactUncheckedCreateInput>;
};
export type EmployeeEmergencyContactCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EmployeeEmergencyContactCreateManyInput | Prisma.EmployeeEmergencyContactCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EmployeeEmergencyContactCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    data: Prisma.EmployeeEmergencyContactCreateManyInput | Prisma.EmployeeEmergencyContactCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.EmployeeEmergencyContactIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type EmployeeEmergencyContactUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeEmergencyContactUpdateInput, Prisma.EmployeeEmergencyContactUncheckedUpdateInput>;
    where: Prisma.EmployeeEmergencyContactWhereUniqueInput;
};
export type EmployeeEmergencyContactUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EmployeeEmergencyContactUpdateManyMutationInput, Prisma.EmployeeEmergencyContactUncheckedUpdateManyInput>;
    where?: Prisma.EmployeeEmergencyContactWhereInput;
    limit?: number;
};
export type EmployeeEmergencyContactUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeEmergencyContactUpdateManyMutationInput, Prisma.EmployeeEmergencyContactUncheckedUpdateManyInput>;
    where?: Prisma.EmployeeEmergencyContactWhereInput;
    limit?: number;
    include?: Prisma.EmployeeEmergencyContactIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type EmployeeEmergencyContactUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    where: Prisma.EmployeeEmergencyContactWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeEmergencyContactCreateInput, Prisma.EmployeeEmergencyContactUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EmployeeEmergencyContactUpdateInput, Prisma.EmployeeEmergencyContactUncheckedUpdateInput>;
};
export type EmployeeEmergencyContactDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
    where: Prisma.EmployeeEmergencyContactWhereUniqueInput;
};
export type EmployeeEmergencyContactDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeEmergencyContactWhereInput;
    limit?: number;
};
export type EmployeeEmergencyContactDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeEmergencyContactSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeEmergencyContactOmit<ExtArgs> | null;
    include?: Prisma.EmployeeEmergencyContactInclude<ExtArgs> | null;
};
