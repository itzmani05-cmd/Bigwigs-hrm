import { PrismaService } from '../prisma/prisma.service';
import { RbacService } from '../rbac/rbac.service';
export declare const PROJECT_READ_ALL_PERMISSION = "projects:read-all";
interface AccessResult {
    employeeId: string | null;
    isElevated: boolean;
}
export declare class ProjectAccessService {
    private readonly prisma;
    private readonly rbacService;
    constructor(prisma: PrismaService, rbacService: RbacService);
    requireEmployeeId(userId: string): Promise<string>;
    hasFullAccess(userId: string): Promise<boolean>;
    private getMembership;
    private assertProjectExists;
    assertMember(projectId: string, userId: string): Promise<AccessResult>;
    assertManager(projectId: string, userId: string): Promise<AccessResult>;
    assertRole(projectId: string, userId: string, roles: string[]): Promise<AccessResult>;
    projectIdForBoard(boardId: string): Promise<string>;
    projectIdForGroup(groupId: string): Promise<{
        projectId: string;
        boardId: string;
    }>;
    projectIdForTask(taskId: string): Promise<string>;
    projectIdForComment(commentId: string): Promise<string>;
    projectIdForAttachment(attachmentId: string): Promise<string>;
}
export {};
