import { PrismaService } from '../prisma/prisma.service';
import type { AddAttendeeDto } from './dto/add-attendee.dto';
import type { CreateEventDto } from './dto/create-event.dto';
import type { UpdateEventDto } from './dto/update-event.dto';
export declare class EventsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        title: string;
        startAt: Date;
        endAt: Date | null;
        location: string | null;
    }[]>;
    get(id: string): Promise<{
        attendees: ({
            employee: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                userId: string;
                employeeCode: string;
                firstName: string;
                lastName: string | null;
                displayName: string | null;
                profilePhotoUrl: string | null;
                departmentId: string | null;
                designationId: string | null;
                shiftId: string | null;
                employmentType: import("../../generated/prisma/enums").EmploymentType | null;
                employmentStatus: import("../../generated/prisma/enums").EmploymentStatus;
                joiningDate: Date;
                exitDate: Date | null;
                reportingManagerId: string | null;
                workLocation: string | null;
                createdBy: string | null;
                updatedBy: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            employeeId: string;
            eventId: string;
        })[];
    } & {
        id: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        title: string;
        startAt: Date;
        endAt: Date | null;
        location: string | null;
    }>;
    create(dto: CreateEventDto, createdBy: string): import("../../generated/prisma/models").Prisma__EventClient<{
        id: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        title: string;
        startAt: Date;
        endAt: Date | null;
        location: string | null;
    }, never, import("@prisma/client/runtime/client").DefaultArgs, {
        omit: import("../../generated/prisma/internal/prismaNamespace").GlobalOmitConfig | undefined;
    }>;
    update(id: string, dto: UpdateEventDto): Promise<{
        id: string;
        description: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        createdBy: string;
        title: string;
        startAt: Date;
        endAt: Date | null;
        location: string | null;
    }>;
    remove(id: string): Promise<void>;
    listAttendees(eventId: string): Promise<({
        employee: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            employeeCode: string;
            firstName: string;
            lastName: string | null;
            displayName: string | null;
            profilePhotoUrl: string | null;
            departmentId: string | null;
            designationId: string | null;
            shiftId: string | null;
            employmentType: import("../../generated/prisma/enums").EmploymentType | null;
            employmentStatus: import("../../generated/prisma/enums").EmploymentStatus;
            joiningDate: Date;
            exitDate: Date | null;
            reportingManagerId: string | null;
            workLocation: string | null;
            createdBy: string | null;
            updatedBy: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        employeeId: string;
        eventId: string;
    })[]>;
    addAttendee(eventId: string, dto: AddAttendeeDto): Promise<{
        id: string;
        createdAt: Date;
        employeeId: string;
        eventId: string;
    }>;
    removeAttendee(eventId: string, employeeId: string): Promise<void>;
}
