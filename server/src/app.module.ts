import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { SentryModule } from '@sentry/nestjs/setup';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { ActivityModule } from './activity/activity.module';
import { AppController } from './app.controller';
import { AllExceptionsFilter } from './common/all-exceptions.filter';
import { AppService } from './app.service';
import { AnalyticsModule } from './analytics/analytics.module';
import { AssetsModule } from './assets/assets.module';
import { AttendanceModule } from './attendance/attendance.module';
import { AuditModule } from './audit/audit.module';
import { AuditFlagsModule } from './audit-flags/audit-flags.module';
import { AuthModule } from './auth/auth.module';
import { BankDetailsModule } from './bank-details/bank-details.module';
import { BillingModule } from './billing/billing.module';
import { BoardsModule } from './boards/boards.module';
import { CalendarModule } from './calendar/calendar.module';
import { ChatModule } from './chat/chat.module';
import { ChecklistsModule } from './checklists/checklists.module';
import { ExitsModule } from './exits/exits.module';
import { validateEnv } from './config/env.validation';
import { EmployeesModule } from './employees/employees.module';
import { LeaveModule } from './leave/leave.module';
import { MyTeamModule } from './my-team/my-team.module';
import { OrganizationModule } from './organization/organization.module';
import { ShiftAssignmentsModule } from './shift-assignments/shift-assignments.module';
import { PayrollModule } from './payroll/payroll.module';
import { CsrfOriginGuard } from './common/csrf-origin.guard';
import { PayrollReportsModule } from './payroll-reports/payroll-reports.module';
import { PoliciesModule } from './policies/policies.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProjectsModule } from './projects/projects.module';
import { RbacModule } from './rbac/rbac.module';
import { StickyNotesModule } from './sticky-notes/sticky-notes.module';
import { StorageModule } from './storage/storage.module';
import { NotificationsModule } from './notifications/notifications.module';
import { TasksModule } from './tasks/tasks.module';
import { WorkSessionsModule } from './work-sessions/work-sessions.module';

@Module({
  imports: [
    SentryModule.forRoot(),
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    ThrottlerModule.forRoot([
      {
        name: 'default',
        ttl: 60_000,
        limit: 100,
      },
    ]),
    PrismaModule,
    StorageModule,
    NotificationsModule,
    AuditModule,
    RbacModule,
    AuthModule,
    EmployeesModule,
    BankDetailsModule,
    OrganizationModule,
    ShiftAssignmentsModule,
    LeaveModule,
    CalendarModule,
    ProjectsModule,
    BoardsModule,
    TasksModule,
    AttendanceModule,
    WorkSessionsModule,
    ActivityModule,
    PayrollModule,
    AnalyticsModule,
    PayrollReportsModule,
    BillingModule,
    AssetsModule,
    ChatModule,
    ChecklistsModule,
    ExitsModule,
    AuditFlagsModule,
    MyTeamModule,
    StickyNotesModule,
    PoliciesModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_FILTER,
      useClass: AllExceptionsFilter,
    },
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      // Cookie auth + SameSite=None in production: refuse cross-site writes.
      provide: APP_GUARD,
      useClass: CsrfOriginGuard,
    },
  ],
})
export class AppModule {}
