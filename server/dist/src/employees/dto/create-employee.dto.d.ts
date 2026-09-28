import { EmploymentType } from '../../../generated/prisma/client';
export declare class CreateEmployeeDto {
    email: string;
    password: string;
    employeeCode: string;
    firstName: string;
    lastName?: string;
    displayName?: string;
    departmentId?: string;
    designationId?: string;
    shiftId?: string;
    employmentType?: EmploymentType;
    joiningDate: string;
    reportingManagerId?: string;
    workLocation?: string;
    roleId?: string;
}
