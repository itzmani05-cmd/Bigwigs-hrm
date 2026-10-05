import type * as runtime from "@prisma/client/runtime/client";
import * as $Enums from "./enums.js";
import type * as Prisma from "./internal/prismaNamespace.js";
export type UuidFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedUuidFilter<$PrismaModel> | string;
};
export type StringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type SortOrderInput = {
    sort: Prisma.SortOrder;
    nulls?: Prisma.NullsOrder;
};
export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedUuidWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedUuidNullableFilter<$PrismaModel> | string | null;
};
export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    mode?: Prisma.QueryMode;
    not?: Prisma.NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type IntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type EnumEmploymentTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | Prisma.EnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel> | $Enums.EmploymentType | null;
};
export type EnumEmploymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentStatus | Prisma.EnumEmploymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EmploymentStatus[] | Prisma.ListEnumEmploymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.EmploymentStatus[] | Prisma.ListEnumEmploymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumEmploymentStatusFilter<$PrismaModel> | $Enums.EmploymentStatus;
};
export type EnumEmploymentTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | Prisma.EnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumEmploymentTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel>;
};
export type EnumEmploymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentStatus | Prisma.EnumEmploymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EmploymentStatus[] | Prisma.ListEnumEmploymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.EmploymentStatus[] | Prisma.ListEnumEmploymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumEmploymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEmploymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEmploymentStatusFilter<$PrismaModel>;
};
export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel> | null;
    in?: bigint[] | number[] | Prisma.ListBigIntFieldRefInput<$PrismaModel> | null;
    notIn?: bigint[] | number[] | Prisma.ListBigIntFieldRefInput<$PrismaModel> | null;
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null;
};
export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel> | null;
    in?: bigint[] | number[] | Prisma.ListBigIntFieldRefInput<$PrismaModel> | null;
    notIn?: bigint[] | number[] | Prisma.ListBigIntFieldRefInput<$PrismaModel> | null;
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
};
export type EnumAttendanceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceStatus | Prisma.EnumAttendanceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AttendanceStatus[] | Prisma.ListEnumAttendanceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AttendanceStatus[] | Prisma.ListEnumAttendanceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAttendanceStatusFilter<$PrismaModel> | $Enums.AttendanceStatus;
};
export type EnumAttendanceSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceSource | Prisma.EnumAttendanceSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.AttendanceSource[] | Prisma.ListEnumAttendanceSourceFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AttendanceSource[] | Prisma.ListEnumAttendanceSourceFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAttendanceSourceFilter<$PrismaModel> | $Enums.AttendanceSource;
};
export type EnumAttendanceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceStatus | Prisma.EnumAttendanceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AttendanceStatus[] | Prisma.ListEnumAttendanceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AttendanceStatus[] | Prisma.ListEnumAttendanceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAttendanceStatusWithAggregatesFilter<$PrismaModel> | $Enums.AttendanceStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAttendanceStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAttendanceStatusFilter<$PrismaModel>;
};
export type EnumAttendanceSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceSource | Prisma.EnumAttendanceSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.AttendanceSource[] | Prisma.ListEnumAttendanceSourceFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AttendanceSource[] | Prisma.ListEnumAttendanceSourceFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAttendanceSourceWithAggregatesFilter<$PrismaModel> | $Enums.AttendanceSource;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAttendanceSourceFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAttendanceSourceFilter<$PrismaModel>;
};
export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type EnumUserSessionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserSessionStatus | Prisma.EnumUserSessionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserSessionStatus[] | Prisma.ListEnumUserSessionStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.UserSessionStatus[] | Prisma.ListEnumUserSessionStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumUserSessionStatusFilter<$PrismaModel> | $Enums.UserSessionStatus;
};
export type EnumUserSessionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserSessionStatus | Prisma.EnumUserSessionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserSessionStatus[] | Prisma.ListEnumUserSessionStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.UserSessionStatus[] | Prisma.ListEnumUserSessionStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumUserSessionStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserSessionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumUserSessionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumUserSessionStatusFilter<$PrismaModel>;
};
export type DecimalFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel>;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel>;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel>;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel>;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalFilter<$PrismaModel>;
};
export type EnumHalfDayTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.HalfDayType | Prisma.EnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.HalfDayType[] | Prisma.ListEnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.HalfDayType[] | Prisma.ListEnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumHalfDayTypeNullableFilter<$PrismaModel> | $Enums.HalfDayType | null;
};
export type EnumLeaveStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.LeaveStatus | Prisma.EnumLeaveStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.LeaveStatus[] | Prisma.ListEnumLeaveStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LeaveStatus[] | Prisma.ListEnumLeaveStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLeaveStatusFilter<$PrismaModel> | $Enums.LeaveStatus;
};
export type EnumHalfDayTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HalfDayType | Prisma.EnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.HalfDayType[] | Prisma.ListEnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.HalfDayType[] | Prisma.ListEnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumHalfDayTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.HalfDayType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumHalfDayTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumHalfDayTypeNullableFilter<$PrismaModel>;
};
export type EnumLeaveStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LeaveStatus | Prisma.EnumLeaveStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.LeaveStatus[] | Prisma.ListEnumLeaveStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LeaveStatus[] | Prisma.ListEnumLeaveStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLeaveStatusWithAggregatesFilter<$PrismaModel> | $Enums.LeaveStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLeaveStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLeaveStatusFilter<$PrismaModel>;
};
export type EnumHolidayTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.HolidayType | Prisma.EnumHolidayTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.HolidayType[] | Prisma.ListEnumHolidayTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.HolidayType[] | Prisma.ListEnumHolidayTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumHolidayTypeFilter<$PrismaModel> | $Enums.HolidayType;
};
export type EnumHolidayTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HolidayType | Prisma.EnumHolidayTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.HolidayType[] | Prisma.ListEnumHolidayTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.HolidayType[] | Prisma.ListEnumHolidayTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumHolidayTypeWithAggregatesFilter<$PrismaModel> | $Enums.HolidayType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumHolidayTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumHolidayTypeFilter<$PrismaModel>;
};
export type JsonNullableFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>, Required<JsonNullableFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>;
export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string[];
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    lte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>, Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>;
export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string[];
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    lte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedJsonNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedJsonNullableFilter<$PrismaModel>;
};
export type EnumProjectStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectStatus | Prisma.EnumProjectStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectStatus[] | Prisma.ListEnumProjectStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectStatus[] | Prisma.ListEnumProjectStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectStatusFilter<$PrismaModel> | $Enums.ProjectStatus;
};
export type EnumPriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.Priority | Prisma.EnumPriorityFieldRefInput<$PrismaModel>;
    in?: $Enums.Priority[] | Prisma.ListEnumPriorityFieldRefInput<$PrismaModel>;
    notIn?: $Enums.Priority[] | Prisma.ListEnumPriorityFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPriorityFilter<$PrismaModel> | $Enums.Priority;
};
export type EnumProjectStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectStatus | Prisma.EnumProjectStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectStatus[] | Prisma.ListEnumProjectStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectStatus[] | Prisma.ListEnumProjectStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProjectStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProjectStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProjectStatusFilter<$PrismaModel>;
};
export type EnumPriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Priority | Prisma.EnumPriorityFieldRefInput<$PrismaModel>;
    in?: $Enums.Priority[] | Prisma.ListEnumPriorityFieldRefInput<$PrismaModel>;
    notIn?: $Enums.Priority[] | Prisma.ListEnumPriorityFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPriorityWithAggregatesFilter<$PrismaModel> | $Enums.Priority;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPriorityFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPriorityFilter<$PrismaModel>;
};
export type EnumProjectMemberRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectMemberRole | Prisma.EnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectMemberRole[] | Prisma.ListEnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectMemberRole[] | Prisma.ListEnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectMemberRoleFilter<$PrismaModel> | $Enums.ProjectMemberRole;
};
export type EnumProjectMemberRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectMemberRole | Prisma.EnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectMemberRole[] | Prisma.ListEnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectMemberRole[] | Prisma.ListEnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectMemberRoleWithAggregatesFilter<$PrismaModel> | $Enums.ProjectMemberRole;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProjectMemberRoleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProjectMemberRoleFilter<$PrismaModel>;
};
export type EnumProjectTargetStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectTargetStatus | Prisma.EnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectTargetStatus[] | Prisma.ListEnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectTargetStatus[] | Prisma.ListEnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectTargetStatusFilter<$PrismaModel> | $Enums.ProjectTargetStatus;
};
export type EnumProjectTargetStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectTargetStatus | Prisma.EnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectTargetStatus[] | Prisma.ListEnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectTargetStatus[] | Prisma.ListEnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectTargetStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProjectTargetStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProjectTargetStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProjectTargetStatusFilter<$PrismaModel>;
};
export type EnumSalaryComponentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SalaryComponentType | Prisma.EnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SalaryComponentType[] | Prisma.ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.SalaryComponentType[] | Prisma.ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumSalaryComponentTypeFilter<$PrismaModel> | $Enums.SalaryComponentType;
};
export type EnumSalaryComponentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SalaryComponentType | Prisma.EnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SalaryComponentType[] | Prisma.ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.SalaryComponentType[] | Prisma.ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumSalaryComponentTypeWithAggregatesFilter<$PrismaModel> | $Enums.SalaryComponentType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSalaryComponentTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSalaryComponentTypeFilter<$PrismaModel>;
};
export type EnumSalaryCalculationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SalaryCalculationType | Prisma.EnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SalaryCalculationType[] | Prisma.ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.SalaryCalculationType[] | Prisma.ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumSalaryCalculationTypeFilter<$PrismaModel> | $Enums.SalaryCalculationType;
};
export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel> | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel> | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type EnumSalaryCalculationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SalaryCalculationType | Prisma.EnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SalaryCalculationType[] | Prisma.ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.SalaryCalculationType[] | Prisma.ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumSalaryCalculationTypeWithAggregatesFilter<$PrismaModel> | $Enums.SalaryCalculationType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSalaryCalculationTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSalaryCalculationTypeFilter<$PrismaModel>;
};
export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel> | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel> | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
};
export type EnumPayrollRunStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollRunStatus | Prisma.EnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollRunStatus[] | Prisma.ListEnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollRunStatus[] | Prisma.ListEnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollRunStatusFilter<$PrismaModel> | $Enums.PayrollRunStatus;
};
export type EnumLOPCalculationMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.LOPCalculationMethod | Prisma.EnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.LOPCalculationMethod[] | Prisma.ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LOPCalculationMethod[] | Prisma.ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLOPCalculationMethodFilter<$PrismaModel> | $Enums.LOPCalculationMethod;
};
export type EnumPayrollRunStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollRunStatus | Prisma.EnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollRunStatus[] | Prisma.ListEnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollRunStatus[] | Prisma.ListEnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollRunStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayrollRunStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollRunStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollRunStatusFilter<$PrismaModel>;
};
export type EnumLOPCalculationMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LOPCalculationMethod | Prisma.EnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.LOPCalculationMethod[] | Prisma.ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LOPCalculationMethod[] | Prisma.ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLOPCalculationMethodWithAggregatesFilter<$PrismaModel> | $Enums.LOPCalculationMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLOPCalculationMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLOPCalculationMethodFilter<$PrismaModel>;
};
export type EnumPayrollItemStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollItemStatus | Prisma.EnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollItemStatus[] | Prisma.ListEnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollItemStatus[] | Prisma.ListEnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollItemStatusFilter<$PrismaModel> | $Enums.PayrollItemStatus;
};
export type EnumPayrollItemStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollItemStatus | Prisma.EnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollItemStatus[] | Prisma.ListEnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollItemStatus[] | Prisma.ListEnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollItemStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayrollItemStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollItemStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollItemStatusFilter<$PrismaModel>;
};
export type EnumPayrollLineTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollLineType | Prisma.EnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollLineType[] | Prisma.ListEnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollLineType[] | Prisma.ListEnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollLineTypeFilter<$PrismaModel> | $Enums.PayrollLineType;
};
export type EnumPayrollLineTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollLineType | Prisma.EnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollLineType[] | Prisma.ListEnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollLineType[] | Prisma.ListEnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollLineTypeWithAggregatesFilter<$PrismaModel> | $Enums.PayrollLineType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollLineTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollLineTypeFilter<$PrismaModel>;
};
export type EnumLOPSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.LOPSource | Prisma.EnumLOPSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.LOPSource[] | Prisma.ListEnumLOPSourceFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LOPSource[] | Prisma.ListEnumLOPSourceFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLOPSourceFilter<$PrismaModel> | $Enums.LOPSource;
};
export type EnumLOPSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LOPSource | Prisma.EnumLOPSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.LOPSource[] | Prisma.ListEnumLOPSourceFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LOPSource[] | Prisma.ListEnumLOPSourceFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLOPSourceWithAggregatesFilter<$PrismaModel> | $Enums.LOPSource;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLOPSourceFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLOPSourceFilter<$PrismaModel>;
};
export type EnumPayrollAdjustmentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollAdjustmentType | Prisma.EnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollAdjustmentType[] | Prisma.ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollAdjustmentType[] | Prisma.ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollAdjustmentTypeFilter<$PrismaModel> | $Enums.PayrollAdjustmentType;
};
export type EnumPayrollAdjustmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollAdjustmentStatus | Prisma.EnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollAdjustmentStatus[] | Prisma.ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollAdjustmentStatus[] | Prisma.ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollAdjustmentStatusFilter<$PrismaModel> | $Enums.PayrollAdjustmentStatus;
};
export type EnumPayrollAdjustmentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollAdjustmentType | Prisma.EnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollAdjustmentType[] | Prisma.ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollAdjustmentType[] | Prisma.ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollAdjustmentTypeWithAggregatesFilter<$PrismaModel> | $Enums.PayrollAdjustmentType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollAdjustmentTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollAdjustmentTypeFilter<$PrismaModel>;
};
export type EnumPayrollAdjustmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollAdjustmentStatus | Prisma.EnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollAdjustmentStatus[] | Prisma.ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollAdjustmentStatus[] | Prisma.ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollAdjustmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayrollAdjustmentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollAdjustmentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollAdjustmentStatusFilter<$PrismaModel>;
};
export type EnumStatutoryTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutoryType | Prisma.EnumStatutoryTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.StatutoryType[] | Prisma.ListEnumStatutoryTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.StatutoryType[] | Prisma.ListEnumStatutoryTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumStatutoryTypeFilter<$PrismaModel> | $Enums.StatutoryType;
};
export type EnumContributionSideFilter<$PrismaModel = never> = {
    equals?: $Enums.ContributionSide | Prisma.EnumContributionSideFieldRefInput<$PrismaModel>;
    in?: $Enums.ContributionSide[] | Prisma.ListEnumContributionSideFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ContributionSide[] | Prisma.ListEnumContributionSideFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumContributionSideFilter<$PrismaModel> | $Enums.ContributionSide;
};
export type EnumStatutoryTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutoryType | Prisma.EnumStatutoryTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.StatutoryType[] | Prisma.ListEnumStatutoryTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.StatutoryType[] | Prisma.ListEnumStatutoryTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumStatutoryTypeWithAggregatesFilter<$PrismaModel> | $Enums.StatutoryType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumStatutoryTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumStatutoryTypeFilter<$PrismaModel>;
};
export type EnumContributionSideWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContributionSide | Prisma.EnumContributionSideFieldRefInput<$PrismaModel>;
    in?: $Enums.ContributionSide[] | Prisma.ListEnumContributionSideFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ContributionSide[] | Prisma.ListEnumContributionSideFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumContributionSideWithAggregatesFilter<$PrismaModel> | $Enums.ContributionSide;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumContributionSideFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumContributionSideFilter<$PrismaModel>;
};
export type EnumTaxRegimeFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxRegime | Prisma.EnumTaxRegimeFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxRegime[] | Prisma.ListEnumTaxRegimeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxRegime[] | Prisma.ListEnumTaxRegimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxRegimeFilter<$PrismaModel> | $Enums.TaxRegime;
};
export type EnumTaxDeclarationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxDeclarationStatus | Prisma.EnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxDeclarationStatus[] | Prisma.ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxDeclarationStatus[] | Prisma.ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxDeclarationStatusFilter<$PrismaModel> | $Enums.TaxDeclarationStatus;
};
export type EnumTaxRegimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxRegime | Prisma.EnumTaxRegimeFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxRegime[] | Prisma.ListEnumTaxRegimeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxRegime[] | Prisma.ListEnumTaxRegimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxRegimeWithAggregatesFilter<$PrismaModel> | $Enums.TaxRegime;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTaxRegimeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTaxRegimeFilter<$PrismaModel>;
};
export type EnumTaxDeclarationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxDeclarationStatus | Prisma.EnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxDeclarationStatus[] | Prisma.ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxDeclarationStatus[] | Prisma.ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxDeclarationStatusWithAggregatesFilter<$PrismaModel> | $Enums.TaxDeclarationStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTaxDeclarationStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTaxDeclarationStatusFilter<$PrismaModel>;
};
export type EnumTaxComputationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxComputationStatus | Prisma.EnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxComputationStatus[] | Prisma.ListEnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxComputationStatus[] | Prisma.ListEnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxComputationStatusFilter<$PrismaModel> | $Enums.TaxComputationStatus;
};
export type EnumTaxComputationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxComputationStatus | Prisma.EnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxComputationStatus[] | Prisma.ListEnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxComputationStatus[] | Prisma.ListEnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxComputationStatusWithAggregatesFilter<$PrismaModel> | $Enums.TaxComputationStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTaxComputationStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTaxComputationStatusFilter<$PrismaModel>;
};
export type EnumPayslipStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayslipStatus | Prisma.EnumPayslipStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayslipStatus[] | Prisma.ListEnumPayslipStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayslipStatus[] | Prisma.ListEnumPayslipStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayslipStatusFilter<$PrismaModel> | $Enums.PayslipStatus;
};
export type EnumPayslipStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayslipStatus | Prisma.EnumPayslipStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayslipStatus[] | Prisma.ListEnumPayslipStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayslipStatus[] | Prisma.ListEnumPayslipStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayslipStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayslipStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayslipStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayslipStatusFilter<$PrismaModel>;
};
export type EnumPayrollPaymentMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollPaymentMethod | Prisma.EnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollPaymentMethod[] | Prisma.ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollPaymentMethod[] | Prisma.ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollPaymentMethodFilter<$PrismaModel> | $Enums.PayrollPaymentMethod;
};
export type EnumPayrollPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollPaymentStatus | Prisma.EnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollPaymentStatus[] | Prisma.ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollPaymentStatus[] | Prisma.ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollPaymentStatusFilter<$PrismaModel> | $Enums.PayrollPaymentStatus;
};
export type EnumPayrollPaymentMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollPaymentMethod | Prisma.EnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollPaymentMethod[] | Prisma.ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollPaymentMethod[] | Prisma.ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollPaymentMethodWithAggregatesFilter<$PrismaModel> | $Enums.PayrollPaymentMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollPaymentMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollPaymentMethodFilter<$PrismaModel>;
};
export type EnumPayrollPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollPaymentStatus | Prisma.EnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollPaymentStatus[] | Prisma.ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollPaymentStatus[] | Prisma.ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayrollPaymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollPaymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollPaymentStatusFilter<$PrismaModel>;
};
export type EnumAssetStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetStatus | Prisma.EnumAssetStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetStatus[] | Prisma.ListEnumAssetStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetStatus[] | Prisma.ListEnumAssetStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetStatusFilter<$PrismaModel> | $Enums.AssetStatus;
};
export type EnumAssetConditionFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetCondition | Prisma.EnumAssetConditionFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetCondition[] | Prisma.ListEnumAssetConditionFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetCondition[] | Prisma.ListEnumAssetConditionFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetConditionFilter<$PrismaModel> | $Enums.AssetCondition;
};
export type EnumAssetStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetStatus | Prisma.EnumAssetStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetStatus[] | Prisma.ListEnumAssetStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetStatus[] | Prisma.ListEnumAssetStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetStatusWithAggregatesFilter<$PrismaModel> | $Enums.AssetStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetStatusFilter<$PrismaModel>;
};
export type EnumAssetConditionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetCondition | Prisma.EnumAssetConditionFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetCondition[] | Prisma.ListEnumAssetConditionFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetCondition[] | Prisma.ListEnumAssetConditionFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetConditionWithAggregatesFilter<$PrismaModel> | $Enums.AssetCondition;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetConditionFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetConditionFilter<$PrismaModel>;
};
export type EnumAssetMaintenanceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetMaintenanceStatus | Prisma.EnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetMaintenanceStatus[] | Prisma.ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetMaintenanceStatus[] | Prisma.ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetMaintenanceStatusFilter<$PrismaModel> | $Enums.AssetMaintenanceStatus;
};
export type EnumAssetMaintenanceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetMaintenanceStatus | Prisma.EnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetMaintenanceStatus[] | Prisma.ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetMaintenanceStatus[] | Prisma.ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetMaintenanceStatusWithAggregatesFilter<$PrismaModel> | $Enums.AssetMaintenanceStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetMaintenanceStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetMaintenanceStatusFilter<$PrismaModel>;
};
export type EnumAssetRequestTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetRequestType | Prisma.EnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetRequestType[] | Prisma.ListEnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetRequestType[] | Prisma.ListEnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetRequestTypeFilter<$PrismaModel> | $Enums.AssetRequestType;
};
export type EnumAssetRequestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetRequestStatus | Prisma.EnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetRequestStatus[] | Prisma.ListEnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetRequestStatus[] | Prisma.ListEnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetRequestStatusFilter<$PrismaModel> | $Enums.AssetRequestStatus;
};
export type EnumAssetRequestTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetRequestType | Prisma.EnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetRequestType[] | Prisma.ListEnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetRequestType[] | Prisma.ListEnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetRequestTypeWithAggregatesFilter<$PrismaModel> | $Enums.AssetRequestType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetRequestTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetRequestTypeFilter<$PrismaModel>;
};
export type EnumAssetRequestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetRequestStatus | Prisma.EnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetRequestStatus[] | Prisma.ListEnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetRequestStatus[] | Prisma.ListEnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetRequestStatusWithAggregatesFilter<$PrismaModel> | $Enums.AssetRequestStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetRequestStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetRequestStatusFilter<$PrismaModel>;
};
export type EnumClientStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ClientStatus | Prisma.EnumClientStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ClientStatus[] | Prisma.ListEnumClientStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ClientStatus[] | Prisma.ListEnumClientStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumClientStatusFilter<$PrismaModel> | $Enums.ClientStatus;
};
export type EnumClientStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ClientStatus | Prisma.EnumClientStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ClientStatus[] | Prisma.ListEnumClientStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ClientStatus[] | Prisma.ListEnumClientStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumClientStatusWithAggregatesFilter<$PrismaModel> | $Enums.ClientStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumClientStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumClientStatusFilter<$PrismaModel>;
};
export type EnumInvoiceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | Prisma.EnumInvoiceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoiceStatus[] | Prisma.ListEnumInvoiceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoiceStatus[] | Prisma.ListEnumInvoiceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel> | $Enums.InvoiceStatus;
};
export type EnumInvoiceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | Prisma.EnumInvoiceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoiceStatus[] | Prisma.ListEnumInvoiceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoiceStatus[] | Prisma.ListEnumInvoiceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoiceStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel>;
};
export type EnumInvoicePaymentMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoicePaymentMethod | Prisma.EnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoicePaymentMethod[] | Prisma.ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoicePaymentMethod[] | Prisma.ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoicePaymentMethodFilter<$PrismaModel> | $Enums.InvoicePaymentMethod;
};
export type EnumInvoicePaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoicePaymentStatus | Prisma.EnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoicePaymentStatus[] | Prisma.ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoicePaymentStatus[] | Prisma.ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoicePaymentStatusFilter<$PrismaModel> | $Enums.InvoicePaymentStatus;
};
export type EnumInvoicePaymentMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoicePaymentMethod | Prisma.EnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoicePaymentMethod[] | Prisma.ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoicePaymentMethod[] | Prisma.ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoicePaymentMethodWithAggregatesFilter<$PrismaModel> | $Enums.InvoicePaymentMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInvoicePaymentMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInvoicePaymentMethodFilter<$PrismaModel>;
};
export type EnumInvoicePaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoicePaymentStatus | Prisma.EnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoicePaymentStatus[] | Prisma.ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoicePaymentStatus[] | Prisma.ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoicePaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoicePaymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInvoicePaymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInvoicePaymentStatusFilter<$PrismaModel>;
};
export type EnumChatChannelTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatChannelType | Prisma.EnumChatChannelTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatChannelType[] | Prisma.ListEnumChatChannelTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatChannelType[] | Prisma.ListEnumChatChannelTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatChannelTypeFilter<$PrismaModel> | $Enums.ChatChannelType;
};
export type EnumChatChannelTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatChannelType | Prisma.EnumChatChannelTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatChannelType[] | Prisma.ListEnumChatChannelTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatChannelType[] | Prisma.ListEnumChatChannelTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatChannelTypeWithAggregatesFilter<$PrismaModel> | $Enums.ChatChannelType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumChatChannelTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumChatChannelTypeFilter<$PrismaModel>;
};
export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedUuidFilter<$PrismaModel> | string;
};
export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringFilter<$PrismaModel> | string;
};
export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringNullableFilter<$PrismaModel> | string | null;
};
export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolFilter<$PrismaModel> | boolean;
};
export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeFilter<$PrismaModel> | Date | string;
};
export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedUuidWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntFilter<$PrismaModel> | number;
};
export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel>;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedStringFilter<$PrismaModel>;
    _max?: Prisma.NestedStringFilter<$PrismaModel>;
};
export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    startsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    endsWith?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableFilter<$PrismaModel> | number | null;
};
export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | Prisma.BooleanFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBoolWithAggregatesFilter<$PrismaModel> | boolean;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedBoolFilter<$PrismaModel>;
    _max?: Prisma.NestedBoolFilter<$PrismaModel>;
};
export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeFilter<$PrismaModel>;
};
export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
};
export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | Prisma.ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | Prisma.DateTimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDateTimeNullableFilter<$PrismaModel>;
};
export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedUuidNullableFilter<$PrismaModel> | string | null;
};
export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | Prisma.StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | Prisma.ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    lte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gt?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    gte?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedStringNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedStringNullableFilter<$PrismaModel>;
};
export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedIntFilter<$PrismaModel>;
    _max?: Prisma.NestedIntFilter<$PrismaModel>;
};
export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    in?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel>;
    notIn?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel>;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatFilter<$PrismaModel> | number;
};
export type NestedEnumEmploymentTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | Prisma.EnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel> | $Enums.EmploymentType | null;
};
export type NestedEnumEmploymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentStatus | Prisma.EnumEmploymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EmploymentStatus[] | Prisma.ListEnumEmploymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.EmploymentStatus[] | Prisma.ListEnumEmploymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumEmploymentStatusFilter<$PrismaModel> | $Enums.EmploymentStatus;
};
export type NestedEnumEmploymentTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | Prisma.EnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.EmploymentType[] | Prisma.ListEnumEmploymentTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumEmploymentTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEmploymentTypeNullableFilter<$PrismaModel>;
};
export type NestedEnumEmploymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentStatus | Prisma.EnumEmploymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.EmploymentStatus[] | Prisma.ListEnumEmploymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.EmploymentStatus[] | Prisma.ListEnumEmploymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumEmploymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumEmploymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumEmploymentStatusFilter<$PrismaModel>;
};
export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel> | null;
    in?: bigint[] | number[] | Prisma.ListBigIntFieldRefInput<$PrismaModel> | null;
    notIn?: bigint[] | number[] | Prisma.ListBigIntFieldRefInput<$PrismaModel> | null;
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null;
};
export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel> | null;
    in?: bigint[] | number[] | Prisma.ListBigIntFieldRefInput<$PrismaModel> | null;
    notIn?: bigint[] | number[] | Prisma.ListBigIntFieldRefInput<$PrismaModel> | null;
    lt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    lte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gt?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    gte?: bigint | number | Prisma.BigIntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedBigIntNullableFilter<$PrismaModel>;
};
export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | Prisma.FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListFloatFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.FloatFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedFloatNullableFilter<$PrismaModel> | number | null;
};
export type NestedEnumAttendanceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceStatus | Prisma.EnumAttendanceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AttendanceStatus[] | Prisma.ListEnumAttendanceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AttendanceStatus[] | Prisma.ListEnumAttendanceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAttendanceStatusFilter<$PrismaModel> | $Enums.AttendanceStatus;
};
export type NestedEnumAttendanceSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceSource | Prisma.EnumAttendanceSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.AttendanceSource[] | Prisma.ListEnumAttendanceSourceFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AttendanceSource[] | Prisma.ListEnumAttendanceSourceFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAttendanceSourceFilter<$PrismaModel> | $Enums.AttendanceSource;
};
export type NestedEnumAttendanceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceStatus | Prisma.EnumAttendanceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AttendanceStatus[] | Prisma.ListEnumAttendanceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AttendanceStatus[] | Prisma.ListEnumAttendanceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAttendanceStatusWithAggregatesFilter<$PrismaModel> | $Enums.AttendanceStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAttendanceStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAttendanceStatusFilter<$PrismaModel>;
};
export type NestedEnumAttendanceSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AttendanceSource | Prisma.EnumAttendanceSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.AttendanceSource[] | Prisma.ListEnumAttendanceSourceFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AttendanceSource[] | Prisma.ListEnumAttendanceSourceFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAttendanceSourceWithAggregatesFilter<$PrismaModel> | $Enums.AttendanceSource;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAttendanceSourceFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAttendanceSourceFilter<$PrismaModel>;
};
export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | Prisma.IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | Prisma.ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    lte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gt?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    gte?: number | Prisma.IntFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedFloatNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedIntNullableFilter<$PrismaModel>;
};
export type NestedEnumUserSessionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.UserSessionStatus | Prisma.EnumUserSessionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserSessionStatus[] | Prisma.ListEnumUserSessionStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.UserSessionStatus[] | Prisma.ListEnumUserSessionStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumUserSessionStatusFilter<$PrismaModel> | $Enums.UserSessionStatus;
};
export type NestedEnumUserSessionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserSessionStatus | Prisma.EnumUserSessionStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.UserSessionStatus[] | Prisma.ListEnumUserSessionStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.UserSessionStatus[] | Prisma.ListEnumUserSessionStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumUserSessionStatusWithAggregatesFilter<$PrismaModel> | $Enums.UserSessionStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumUserSessionStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumUserSessionStatusFilter<$PrismaModel>;
};
export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel>;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel>;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel>;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel>;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalFilter<$PrismaModel>;
};
export type NestedEnumHalfDayTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.HalfDayType | Prisma.EnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.HalfDayType[] | Prisma.ListEnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.HalfDayType[] | Prisma.ListEnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumHalfDayTypeNullableFilter<$PrismaModel> | $Enums.HalfDayType | null;
};
export type NestedEnumLeaveStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.LeaveStatus | Prisma.EnumLeaveStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.LeaveStatus[] | Prisma.ListEnumLeaveStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LeaveStatus[] | Prisma.ListEnumLeaveStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLeaveStatusFilter<$PrismaModel> | $Enums.LeaveStatus;
};
export type NestedEnumHalfDayTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HalfDayType | Prisma.EnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    in?: $Enums.HalfDayType[] | Prisma.ListEnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    notIn?: $Enums.HalfDayType[] | Prisma.ListEnumHalfDayTypeFieldRefInput<$PrismaModel> | null;
    not?: Prisma.NestedEnumHalfDayTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.HalfDayType | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumHalfDayTypeNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumHalfDayTypeNullableFilter<$PrismaModel>;
};
export type NestedEnumLeaveStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LeaveStatus | Prisma.EnumLeaveStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.LeaveStatus[] | Prisma.ListEnumLeaveStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LeaveStatus[] | Prisma.ListEnumLeaveStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLeaveStatusWithAggregatesFilter<$PrismaModel> | $Enums.LeaveStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLeaveStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLeaveStatusFilter<$PrismaModel>;
};
export type NestedEnumHolidayTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.HolidayType | Prisma.EnumHolidayTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.HolidayType[] | Prisma.ListEnumHolidayTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.HolidayType[] | Prisma.ListEnumHolidayTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumHolidayTypeFilter<$PrismaModel> | $Enums.HolidayType;
};
export type NestedEnumHolidayTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.HolidayType | Prisma.EnumHolidayTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.HolidayType[] | Prisma.ListEnumHolidayTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.HolidayType[] | Prisma.ListEnumHolidayTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumHolidayTypeWithAggregatesFilter<$PrismaModel> | $Enums.HolidayType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumHolidayTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumHolidayTypeFilter<$PrismaModel>;
};
export type NestedJsonNullableFilter<$PrismaModel = never> = Prisma.PatchUndefined<Prisma.Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>, Required<NestedJsonNullableFilterBase<$PrismaModel>>> | Prisma.OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>;
export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
    path?: string[];
    mode?: Prisma.QueryMode | Prisma.EnumQueryModeFieldRefInput<$PrismaModel>;
    string_contains?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_starts_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    string_ends_with?: string | Prisma.StringFieldRefInput<$PrismaModel>;
    array_starts_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_ends_with?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    array_contains?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | null;
    lt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    lte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gt?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    gte?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel>;
    not?: runtime.InputJsonValue | Prisma.JsonFieldRefInput<$PrismaModel> | Prisma.JsonNullValueFilter;
};
export type NestedEnumProjectStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectStatus | Prisma.EnumProjectStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectStatus[] | Prisma.ListEnumProjectStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectStatus[] | Prisma.ListEnumProjectStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectStatusFilter<$PrismaModel> | $Enums.ProjectStatus;
};
export type NestedEnumPriorityFilter<$PrismaModel = never> = {
    equals?: $Enums.Priority | Prisma.EnumPriorityFieldRefInput<$PrismaModel>;
    in?: $Enums.Priority[] | Prisma.ListEnumPriorityFieldRefInput<$PrismaModel>;
    notIn?: $Enums.Priority[] | Prisma.ListEnumPriorityFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPriorityFilter<$PrismaModel> | $Enums.Priority;
};
export type NestedEnumProjectStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectStatus | Prisma.EnumProjectStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectStatus[] | Prisma.ListEnumProjectStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectStatus[] | Prisma.ListEnumProjectStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProjectStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProjectStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProjectStatusFilter<$PrismaModel>;
};
export type NestedEnumPriorityWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Priority | Prisma.EnumPriorityFieldRefInput<$PrismaModel>;
    in?: $Enums.Priority[] | Prisma.ListEnumPriorityFieldRefInput<$PrismaModel>;
    notIn?: $Enums.Priority[] | Prisma.ListEnumPriorityFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPriorityWithAggregatesFilter<$PrismaModel> | $Enums.Priority;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPriorityFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPriorityFilter<$PrismaModel>;
};
export type NestedEnumProjectMemberRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectMemberRole | Prisma.EnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectMemberRole[] | Prisma.ListEnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectMemberRole[] | Prisma.ListEnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectMemberRoleFilter<$PrismaModel> | $Enums.ProjectMemberRole;
};
export type NestedEnumProjectMemberRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectMemberRole | Prisma.EnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectMemberRole[] | Prisma.ListEnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectMemberRole[] | Prisma.ListEnumProjectMemberRoleFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectMemberRoleWithAggregatesFilter<$PrismaModel> | $Enums.ProjectMemberRole;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProjectMemberRoleFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProjectMemberRoleFilter<$PrismaModel>;
};
export type NestedEnumProjectTargetStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectTargetStatus | Prisma.EnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectTargetStatus[] | Prisma.ListEnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectTargetStatus[] | Prisma.ListEnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectTargetStatusFilter<$PrismaModel> | $Enums.ProjectTargetStatus;
};
export type NestedEnumProjectTargetStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ProjectTargetStatus | Prisma.EnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ProjectTargetStatus[] | Prisma.ListEnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ProjectTargetStatus[] | Prisma.ListEnumProjectTargetStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumProjectTargetStatusWithAggregatesFilter<$PrismaModel> | $Enums.ProjectTargetStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumProjectTargetStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumProjectTargetStatusFilter<$PrismaModel>;
};
export type NestedEnumSalaryComponentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SalaryComponentType | Prisma.EnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SalaryComponentType[] | Prisma.ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.SalaryComponentType[] | Prisma.ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumSalaryComponentTypeFilter<$PrismaModel> | $Enums.SalaryComponentType;
};
export type NestedEnumSalaryComponentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SalaryComponentType | Prisma.EnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SalaryComponentType[] | Prisma.ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.SalaryComponentType[] | Prisma.ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumSalaryComponentTypeWithAggregatesFilter<$PrismaModel> | $Enums.SalaryComponentType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSalaryComponentTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSalaryComponentTypeFilter<$PrismaModel>;
};
export type NestedEnumSalaryCalculationTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SalaryCalculationType | Prisma.EnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SalaryCalculationType[] | Prisma.ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.SalaryCalculationType[] | Prisma.ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumSalaryCalculationTypeFilter<$PrismaModel> | $Enums.SalaryCalculationType;
};
export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel> | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel> | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
};
export type NestedEnumSalaryCalculationTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SalaryCalculationType | Prisma.EnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.SalaryCalculationType[] | Prisma.ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.SalaryCalculationType[] | Prisma.ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumSalaryCalculationTypeWithAggregatesFilter<$PrismaModel> | $Enums.SalaryCalculationType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumSalaryCalculationTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumSalaryCalculationTypeFilter<$PrismaModel>;
};
export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel> | null;
    in?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel> | null;
    notIn?: runtime.Decimal[] | runtime.DecimalJsLike[] | number[] | string[] | Prisma.ListDecimalFieldRefInput<$PrismaModel> | null;
    lt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    lte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gt?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    gte?: runtime.Decimal | runtime.DecimalJsLike | number | string | Prisma.DecimalFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    _count?: Prisma.NestedIntNullableFilter<$PrismaModel>;
    _avg?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _sum?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _min?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
    _max?: Prisma.NestedDecimalNullableFilter<$PrismaModel>;
};
export type NestedEnumPayrollRunStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollRunStatus | Prisma.EnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollRunStatus[] | Prisma.ListEnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollRunStatus[] | Prisma.ListEnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollRunStatusFilter<$PrismaModel> | $Enums.PayrollRunStatus;
};
export type NestedEnumLOPCalculationMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.LOPCalculationMethod | Prisma.EnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.LOPCalculationMethod[] | Prisma.ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LOPCalculationMethod[] | Prisma.ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLOPCalculationMethodFilter<$PrismaModel> | $Enums.LOPCalculationMethod;
};
export type NestedEnumPayrollRunStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollRunStatus | Prisma.EnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollRunStatus[] | Prisma.ListEnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollRunStatus[] | Prisma.ListEnumPayrollRunStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollRunStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayrollRunStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollRunStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollRunStatusFilter<$PrismaModel>;
};
export type NestedEnumLOPCalculationMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LOPCalculationMethod | Prisma.EnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.LOPCalculationMethod[] | Prisma.ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LOPCalculationMethod[] | Prisma.ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLOPCalculationMethodWithAggregatesFilter<$PrismaModel> | $Enums.LOPCalculationMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLOPCalculationMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLOPCalculationMethodFilter<$PrismaModel>;
};
export type NestedEnumPayrollItemStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollItemStatus | Prisma.EnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollItemStatus[] | Prisma.ListEnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollItemStatus[] | Prisma.ListEnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollItemStatusFilter<$PrismaModel> | $Enums.PayrollItemStatus;
};
export type NestedEnumPayrollItemStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollItemStatus | Prisma.EnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollItemStatus[] | Prisma.ListEnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollItemStatus[] | Prisma.ListEnumPayrollItemStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollItemStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayrollItemStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollItemStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollItemStatusFilter<$PrismaModel>;
};
export type NestedEnumPayrollLineTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollLineType | Prisma.EnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollLineType[] | Prisma.ListEnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollLineType[] | Prisma.ListEnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollLineTypeFilter<$PrismaModel> | $Enums.PayrollLineType;
};
export type NestedEnumPayrollLineTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollLineType | Prisma.EnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollLineType[] | Prisma.ListEnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollLineType[] | Prisma.ListEnumPayrollLineTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollLineTypeWithAggregatesFilter<$PrismaModel> | $Enums.PayrollLineType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollLineTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollLineTypeFilter<$PrismaModel>;
};
export type NestedEnumLOPSourceFilter<$PrismaModel = never> = {
    equals?: $Enums.LOPSource | Prisma.EnumLOPSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.LOPSource[] | Prisma.ListEnumLOPSourceFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LOPSource[] | Prisma.ListEnumLOPSourceFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLOPSourceFilter<$PrismaModel> | $Enums.LOPSource;
};
export type NestedEnumLOPSourceWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.LOPSource | Prisma.EnumLOPSourceFieldRefInput<$PrismaModel>;
    in?: $Enums.LOPSource[] | Prisma.ListEnumLOPSourceFieldRefInput<$PrismaModel>;
    notIn?: $Enums.LOPSource[] | Prisma.ListEnumLOPSourceFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumLOPSourceWithAggregatesFilter<$PrismaModel> | $Enums.LOPSource;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumLOPSourceFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumLOPSourceFilter<$PrismaModel>;
};
export type NestedEnumPayrollAdjustmentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollAdjustmentType | Prisma.EnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollAdjustmentType[] | Prisma.ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollAdjustmentType[] | Prisma.ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollAdjustmentTypeFilter<$PrismaModel> | $Enums.PayrollAdjustmentType;
};
export type NestedEnumPayrollAdjustmentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollAdjustmentStatus | Prisma.EnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollAdjustmentStatus[] | Prisma.ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollAdjustmentStatus[] | Prisma.ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollAdjustmentStatusFilter<$PrismaModel> | $Enums.PayrollAdjustmentStatus;
};
export type NestedEnumPayrollAdjustmentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollAdjustmentType | Prisma.EnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollAdjustmentType[] | Prisma.ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollAdjustmentType[] | Prisma.ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollAdjustmentTypeWithAggregatesFilter<$PrismaModel> | $Enums.PayrollAdjustmentType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollAdjustmentTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollAdjustmentTypeFilter<$PrismaModel>;
};
export type NestedEnumPayrollAdjustmentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollAdjustmentStatus | Prisma.EnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollAdjustmentStatus[] | Prisma.ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollAdjustmentStatus[] | Prisma.ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollAdjustmentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayrollAdjustmentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollAdjustmentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollAdjustmentStatusFilter<$PrismaModel>;
};
export type NestedEnumStatutoryTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutoryType | Prisma.EnumStatutoryTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.StatutoryType[] | Prisma.ListEnumStatutoryTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.StatutoryType[] | Prisma.ListEnumStatutoryTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumStatutoryTypeFilter<$PrismaModel> | $Enums.StatutoryType;
};
export type NestedEnumContributionSideFilter<$PrismaModel = never> = {
    equals?: $Enums.ContributionSide | Prisma.EnumContributionSideFieldRefInput<$PrismaModel>;
    in?: $Enums.ContributionSide[] | Prisma.ListEnumContributionSideFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ContributionSide[] | Prisma.ListEnumContributionSideFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumContributionSideFilter<$PrismaModel> | $Enums.ContributionSide;
};
export type NestedEnumStatutoryTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutoryType | Prisma.EnumStatutoryTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.StatutoryType[] | Prisma.ListEnumStatutoryTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.StatutoryType[] | Prisma.ListEnumStatutoryTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumStatutoryTypeWithAggregatesFilter<$PrismaModel> | $Enums.StatutoryType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumStatutoryTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumStatutoryTypeFilter<$PrismaModel>;
};
export type NestedEnumContributionSideWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ContributionSide | Prisma.EnumContributionSideFieldRefInput<$PrismaModel>;
    in?: $Enums.ContributionSide[] | Prisma.ListEnumContributionSideFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ContributionSide[] | Prisma.ListEnumContributionSideFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumContributionSideWithAggregatesFilter<$PrismaModel> | $Enums.ContributionSide;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumContributionSideFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumContributionSideFilter<$PrismaModel>;
};
export type NestedEnumTaxRegimeFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxRegime | Prisma.EnumTaxRegimeFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxRegime[] | Prisma.ListEnumTaxRegimeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxRegime[] | Prisma.ListEnumTaxRegimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxRegimeFilter<$PrismaModel> | $Enums.TaxRegime;
};
export type NestedEnumTaxDeclarationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxDeclarationStatus | Prisma.EnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxDeclarationStatus[] | Prisma.ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxDeclarationStatus[] | Prisma.ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxDeclarationStatusFilter<$PrismaModel> | $Enums.TaxDeclarationStatus;
};
export type NestedEnumTaxRegimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxRegime | Prisma.EnumTaxRegimeFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxRegime[] | Prisma.ListEnumTaxRegimeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxRegime[] | Prisma.ListEnumTaxRegimeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxRegimeWithAggregatesFilter<$PrismaModel> | $Enums.TaxRegime;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTaxRegimeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTaxRegimeFilter<$PrismaModel>;
};
export type NestedEnumTaxDeclarationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxDeclarationStatus | Prisma.EnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxDeclarationStatus[] | Prisma.ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxDeclarationStatus[] | Prisma.ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxDeclarationStatusWithAggregatesFilter<$PrismaModel> | $Enums.TaxDeclarationStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTaxDeclarationStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTaxDeclarationStatusFilter<$PrismaModel>;
};
export type NestedEnumTaxComputationStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxComputationStatus | Prisma.EnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxComputationStatus[] | Prisma.ListEnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxComputationStatus[] | Prisma.ListEnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxComputationStatusFilter<$PrismaModel> | $Enums.TaxComputationStatus;
};
export type NestedEnumTaxComputationStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.TaxComputationStatus | Prisma.EnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.TaxComputationStatus[] | Prisma.ListEnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.TaxComputationStatus[] | Prisma.ListEnumTaxComputationStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumTaxComputationStatusWithAggregatesFilter<$PrismaModel> | $Enums.TaxComputationStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumTaxComputationStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumTaxComputationStatusFilter<$PrismaModel>;
};
export type NestedEnumPayslipStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayslipStatus | Prisma.EnumPayslipStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayslipStatus[] | Prisma.ListEnumPayslipStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayslipStatus[] | Prisma.ListEnumPayslipStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayslipStatusFilter<$PrismaModel> | $Enums.PayslipStatus;
};
export type NestedEnumPayslipStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayslipStatus | Prisma.EnumPayslipStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayslipStatus[] | Prisma.ListEnumPayslipStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayslipStatus[] | Prisma.ListEnumPayslipStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayslipStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayslipStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayslipStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayslipStatusFilter<$PrismaModel>;
};
export type NestedEnumPayrollPaymentMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollPaymentMethod | Prisma.EnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollPaymentMethod[] | Prisma.ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollPaymentMethod[] | Prisma.ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollPaymentMethodFilter<$PrismaModel> | $Enums.PayrollPaymentMethod;
};
export type NestedEnumPayrollPaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollPaymentStatus | Prisma.EnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollPaymentStatus[] | Prisma.ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollPaymentStatus[] | Prisma.ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollPaymentStatusFilter<$PrismaModel> | $Enums.PayrollPaymentStatus;
};
export type NestedEnumPayrollPaymentMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollPaymentMethod | Prisma.EnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollPaymentMethod[] | Prisma.ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollPaymentMethod[] | Prisma.ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollPaymentMethodWithAggregatesFilter<$PrismaModel> | $Enums.PayrollPaymentMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollPaymentMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollPaymentMethodFilter<$PrismaModel>;
};
export type NestedEnumPayrollPaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PayrollPaymentStatus | Prisma.EnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.PayrollPaymentStatus[] | Prisma.ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.PayrollPaymentStatus[] | Prisma.ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumPayrollPaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.PayrollPaymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumPayrollPaymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumPayrollPaymentStatusFilter<$PrismaModel>;
};
export type NestedEnumAssetStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetStatus | Prisma.EnumAssetStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetStatus[] | Prisma.ListEnumAssetStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetStatus[] | Prisma.ListEnumAssetStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetStatusFilter<$PrismaModel> | $Enums.AssetStatus;
};
export type NestedEnumAssetConditionFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetCondition | Prisma.EnumAssetConditionFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetCondition[] | Prisma.ListEnumAssetConditionFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetCondition[] | Prisma.ListEnumAssetConditionFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetConditionFilter<$PrismaModel> | $Enums.AssetCondition;
};
export type NestedEnumAssetStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetStatus | Prisma.EnumAssetStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetStatus[] | Prisma.ListEnumAssetStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetStatus[] | Prisma.ListEnumAssetStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetStatusWithAggregatesFilter<$PrismaModel> | $Enums.AssetStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetStatusFilter<$PrismaModel>;
};
export type NestedEnumAssetConditionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetCondition | Prisma.EnumAssetConditionFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetCondition[] | Prisma.ListEnumAssetConditionFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetCondition[] | Prisma.ListEnumAssetConditionFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetConditionWithAggregatesFilter<$PrismaModel> | $Enums.AssetCondition;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetConditionFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetConditionFilter<$PrismaModel>;
};
export type NestedEnumAssetMaintenanceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetMaintenanceStatus | Prisma.EnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetMaintenanceStatus[] | Prisma.ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetMaintenanceStatus[] | Prisma.ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetMaintenanceStatusFilter<$PrismaModel> | $Enums.AssetMaintenanceStatus;
};
export type NestedEnumAssetMaintenanceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetMaintenanceStatus | Prisma.EnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetMaintenanceStatus[] | Prisma.ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetMaintenanceStatus[] | Prisma.ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetMaintenanceStatusWithAggregatesFilter<$PrismaModel> | $Enums.AssetMaintenanceStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetMaintenanceStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetMaintenanceStatusFilter<$PrismaModel>;
};
export type NestedEnumAssetRequestTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetRequestType | Prisma.EnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetRequestType[] | Prisma.ListEnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetRequestType[] | Prisma.ListEnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetRequestTypeFilter<$PrismaModel> | $Enums.AssetRequestType;
};
export type NestedEnumAssetRequestStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetRequestStatus | Prisma.EnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetRequestStatus[] | Prisma.ListEnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetRequestStatus[] | Prisma.ListEnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetRequestStatusFilter<$PrismaModel> | $Enums.AssetRequestStatus;
};
export type NestedEnumAssetRequestTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetRequestType | Prisma.EnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetRequestType[] | Prisma.ListEnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetRequestType[] | Prisma.ListEnumAssetRequestTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetRequestTypeWithAggregatesFilter<$PrismaModel> | $Enums.AssetRequestType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetRequestTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetRequestTypeFilter<$PrismaModel>;
};
export type NestedEnumAssetRequestStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetRequestStatus | Prisma.EnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.AssetRequestStatus[] | Prisma.ListEnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.AssetRequestStatus[] | Prisma.ListEnumAssetRequestStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumAssetRequestStatusWithAggregatesFilter<$PrismaModel> | $Enums.AssetRequestStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumAssetRequestStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumAssetRequestStatusFilter<$PrismaModel>;
};
export type NestedEnumClientStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.ClientStatus | Prisma.EnumClientStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ClientStatus[] | Prisma.ListEnumClientStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ClientStatus[] | Prisma.ListEnumClientStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumClientStatusFilter<$PrismaModel> | $Enums.ClientStatus;
};
export type NestedEnumClientStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ClientStatus | Prisma.EnumClientStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.ClientStatus[] | Prisma.ListEnumClientStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ClientStatus[] | Prisma.ListEnumClientStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumClientStatusWithAggregatesFilter<$PrismaModel> | $Enums.ClientStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumClientStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumClientStatusFilter<$PrismaModel>;
};
export type NestedEnumInvoiceStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | Prisma.EnumInvoiceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoiceStatus[] | Prisma.ListEnumInvoiceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoiceStatus[] | Prisma.ListEnumInvoiceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel> | $Enums.InvoiceStatus;
};
export type NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoiceStatus | Prisma.EnumInvoiceStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoiceStatus[] | Prisma.ListEnumInvoiceStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoiceStatus[] | Prisma.ListEnumInvoiceStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoiceStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoiceStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInvoiceStatusFilter<$PrismaModel>;
};
export type NestedEnumInvoicePaymentMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoicePaymentMethod | Prisma.EnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoicePaymentMethod[] | Prisma.ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoicePaymentMethod[] | Prisma.ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoicePaymentMethodFilter<$PrismaModel> | $Enums.InvoicePaymentMethod;
};
export type NestedEnumInvoicePaymentStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoicePaymentStatus | Prisma.EnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoicePaymentStatus[] | Prisma.ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoicePaymentStatus[] | Prisma.ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoicePaymentStatusFilter<$PrismaModel> | $Enums.InvoicePaymentStatus;
};
export type NestedEnumInvoicePaymentMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoicePaymentMethod | Prisma.EnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoicePaymentMethod[] | Prisma.ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoicePaymentMethod[] | Prisma.ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoicePaymentMethodWithAggregatesFilter<$PrismaModel> | $Enums.InvoicePaymentMethod;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInvoicePaymentMethodFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInvoicePaymentMethodFilter<$PrismaModel>;
};
export type NestedEnumInvoicePaymentStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.InvoicePaymentStatus | Prisma.EnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    in?: $Enums.InvoicePaymentStatus[] | Prisma.ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    notIn?: $Enums.InvoicePaymentStatus[] | Prisma.ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumInvoicePaymentStatusWithAggregatesFilter<$PrismaModel> | $Enums.InvoicePaymentStatus;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumInvoicePaymentStatusFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumInvoicePaymentStatusFilter<$PrismaModel>;
};
export type NestedEnumChatChannelTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatChannelType | Prisma.EnumChatChannelTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatChannelType[] | Prisma.ListEnumChatChannelTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatChannelType[] | Prisma.ListEnumChatChannelTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatChannelTypeFilter<$PrismaModel> | $Enums.ChatChannelType;
};
export type NestedEnumChatChannelTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ChatChannelType | Prisma.EnumChatChannelTypeFieldRefInput<$PrismaModel>;
    in?: $Enums.ChatChannelType[] | Prisma.ListEnumChatChannelTypeFieldRefInput<$PrismaModel>;
    notIn?: $Enums.ChatChannelType[] | Prisma.ListEnumChatChannelTypeFieldRefInput<$PrismaModel>;
    not?: Prisma.NestedEnumChatChannelTypeWithAggregatesFilter<$PrismaModel> | $Enums.ChatChannelType;
    _count?: Prisma.NestedIntFilter<$PrismaModel>;
    _min?: Prisma.NestedEnumChatChannelTypeFilter<$PrismaModel>;
    _max?: Prisma.NestedEnumChatChannelTypeFilter<$PrismaModel>;
};
