export declare const PROJECT_MEMBER_ROLES: readonly ["OWNER", "MANAGER", "MEMBER", "VIEWER"];
export declare class AddProjectMemberDto {
    employeeId: string;
    role?: string;
}
