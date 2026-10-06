import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import {
  FinancialYearQueryDto,
  QueryTaxDeclarationsDto,
  RejectTaxDeclarationDto,
  SaveTaxDeclarationDto,
  SubmitTaxDeclarationDto,
} from './dto/tax-declaration.dto';
import {
  PAYROLL_READ,
  TAX_DECLARATIONS_SUBMIT,
  TAX_DECLARATIONS_VERIFY,
} from './payroll.permissions';
import { TaxDeclarationsService } from './tax-declarations.service';

@ApiTags('tax-declarations')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('payroll')
export class TaxDeclarationsController {
  constructor(private readonly declarations: TaxDeclarationsService) {}

  // --- Self-service ---------------------------------------------------------

  @Get('my/tax-declaration')
  @RequirePermissions(TAX_DECLARATIONS_SUBMIT)
  getMine(@CurrentUser() user: User, @Query() query: FinancialYearQueryDto) {
    return this.declarations.getMine(user.id, query.financialYear);
  }

  @Put('my/tax-declaration')
  @RequirePermissions(TAX_DECLARATIONS_SUBMIT)
  saveMine(@CurrentUser() user: User, @Body() dto: SaveTaxDeclarationDto) {
    return this.declarations.saveMine(user.id, dto);
  }

  @Post('my/tax-declaration/submit')
  @RequirePermissions(TAX_DECLARATIONS_SUBMIT)
  submitMine(@CurrentUser() user: User, @Body() dto: SubmitTaxDeclarationDto) {
    return this.declarations.submitMine(user.id, dto.financialYear);
  }

  // --- HR -------------------------------------------------------------------

  @Get('tax-declarations')
  @RequirePermissions(PAYROLL_READ)
  list(@Query() query: QueryTaxDeclarationsDto) {
    return this.declarations.list(query);
  }

  @Get('tax-declarations/:id')
  @RequirePermissions(PAYROLL_READ)
  get(@Param('id', ParseUUIDPipe) id: string) {
    return this.declarations.get(id);
  }

  /** Files (or corrects) a declaration on an employee's behalf. */
  @Put('tax-declarations/employees/:employeeId')
  @RequirePermissions(TAX_DECLARATIONS_VERIFY)
  saveForEmployee(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Body() dto: SaveTaxDeclarationDto,
    @CurrentUser() user: User,
  ) {
    return this.declarations.saveForEmployee(employeeId, dto, user.id);
  }

  @Post('tax-declarations/:id/verify')
  @RequirePermissions(TAX_DECLARATIONS_VERIFY)
  verify(@Param('id', ParseUUIDPipe) id: string, @CurrentUser() user: User) {
    return this.declarations.verify(id, user.id);
  }

  @Post('tax-declarations/:id/reject')
  @RequirePermissions(TAX_DECLARATIONS_VERIFY)
  reject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: RejectTaxDeclarationDto,
    @CurrentUser() user: User,
  ) {
    return this.declarations.reject(id, dto.reason, user.id);
  }
}
