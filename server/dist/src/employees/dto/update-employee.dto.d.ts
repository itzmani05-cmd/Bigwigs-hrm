import { EmploymentType } from '../../../generated/prisma/client';
export declare class UpdateEmployeeDto {
    firstName?: string;
    lastName?: string;
    displayName?: string;
    profilePhotoUrl?: string;
    departmentId?: string;
    designationId?: string;
    shiftId?: string;
    employmentType?: EmploymentType;
    exitDate?: string;
    reportingManagerId?: string;
    workLocation?: string;
}
