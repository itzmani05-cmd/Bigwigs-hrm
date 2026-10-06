import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PermissionsGuard } from '../rbac/permissions.guard';
import { RequirePermissions } from '../rbac/require-permissions.decorator';
import {
  CreateSalaryComponentDto,
  QuerySalaryComponentsDto,
  UpdateSalaryComponentDto,
} from './dto/salary-component.dto';
import {
  CreateSalaryStructureDto,
  PreviewSalaryDto,
  QuerySalaryStructuresDto,
  UpdateSalaryStructureDto,
} from './dto/salary-structure.dto';
import {
  CreateProfessionalTaxRuleDto,
  CreateStatutoryRuleDto,
  QueryStatutoryRulesDto,
  UpdateProfessionalTaxRuleDto,
  UpdateStatutoryRuleDto,
} from './dto/statutory-rule.dto';
import { PAYROLL_MANAGE, PAYROLL_READ } from './payroll.permissions';
import { SalaryComponentsService } from './salary-components.service';
import { SalaryStructuresService } from './salary-structures.service';
import { StatutoryRulesService } from './statutory-rules.service';

@ApiTags('payroll-setup')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('payroll')
export class PayrollSetupController {
  constructor(
    private readonly components: SalaryComponentsService,
    private readonly structures: SalaryStructuresService,
    private readonly rules: StatutoryRulesService,
  ) {}

  // --- Salary components ----------------------------------------------------

  @Get('components')
  @RequirePermissions(PAYROLL_READ)
  listComponents(@Query() query: QuerySalaryComponentsDto) {
    return this.components.list(query);
  }

  @Post('components')
  @RequirePermissions(PAYROLL_MANAGE)
  createComponent(@Body() dto: CreateSalaryComponentDto) {
    return this.components.create(dto);
  }

  @Patch('components/:id')
  @RequirePermissions(PAYROLL_MANAGE)
  updateComponent(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSalaryComponentDto,
  ) {
    return this.components.update(id, dto);
  }

  @Delete('components/:id')
  @HttpCode(204)
  @RequirePermissions(PAYROLL_MANAGE)
  removeComponent(@Param('id', ParseUUIDPipe) id: string) {
    return this.components.remove(id);
  }

  // --- Salary structures ----------------------------------------------------

  @Get('salary-structures')
  @RequirePermissions(PAYROLL_READ)
  listStructures(@Query() query: QuerySalaryStructuresDto) {
    return this.structures.list(query);
  }

  @Get('salary-structures/:id')
  @RequirePermissions(PAYROLL_READ)
  getStructure(@Param('id', ParseUUIDPipe) id: string) {
    return this.structures.get(id);
  }

  /** Full-month component amounts this structure gives for a monthly gross. */
  @Get('salary-structures/:id/preview')
  @RequirePermissions(PAYROLL_READ)
  previewStructure(
    @Param('id', ParseUUIDPipe) id: string,
    @Query() query: PreviewSalaryDto,
  ) {
    return this.structures.preview(id, query.monthlyGross);
  }

  @Post('salary-structures')
  @RequirePermissions(PAYROLL_MANAGE)
  createStructure(@Body() dto: CreateSalaryStructureDto) {
    return this.structures.create(dto);
  }

  @Patch('salary-structures/:id')
  @RequirePermissions(PAYROLL_MANAGE)
  updateStructure(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateSalaryStructureDto,
  ) {
    return this.structures.update(id, dto);
  }

  @Delete('salary-structures/:id')
  @HttpCode(204)
  @RequirePermissions(PAYROLL_MANAGE)
  removeStructure(@Param('id', ParseUUIDPipe) id: string) {
    return this.structures.remove(id);
  }

  // --- Statutory rules ------------------------------------------------------

  /** PF/ESI/TDS rules and professional-tax slabs, as one list. */
  @Get('statutory-rules')
  @RequirePermissions(PAYROLL_READ)
  listRules(@Query() query: QueryStatutoryRulesDto) {
    return this.rules.list(query);
  }

  @Post('statutory-rules')
  @RequirePermissions(PAYROLL_MANAGE)
  createRule(@Body() dto: CreateStatutoryRuleDto) {
    return this.rules.createRule(dto);
  }

  @Patch('statutory-rules/:id')
  @RequirePermissions(PAYROLL_MANAGE)
  updateRule(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateStatutoryRuleDto,
  ) {
    return this.rules.updateRule(id, dto);
  }

  @Delete('statutory-rules/:id')
  @HttpCode(204)
  @RequirePermissions(PAYROLL_MANAGE)
  removeRule(@Param('id', ParseUUIDPipe) id: string) {
    return this.rules.removeRule(id);
  }

  @Post('professional-tax-rules')
  @RequirePermissions(PAYROLL_MANAGE)
  createProfessionalTaxRule(@Body() dto: CreateProfessionalTaxRuleDto) {
    return this.rules.createProfessionalTaxRule(dto);
  }

  @Patch('professional-tax-rules/:id')
  @RequirePermissions(PAYROLL_MANAGE)
  updateProfessionalTaxRule(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProfessionalTaxRuleDto,
  ) {
    return this.rules.updateProfessionalTaxRule(id, dto);
  }

  @Delete('professional-tax-rules/:id')
  @HttpCode(204)
  @RequirePermissions(PAYROLL_MANAGE)
  removeProfessionalTaxRule(@Param('id', ParseUUIDPipe) id: string) {
    return this.rules.removeProfessionalTaxRule(id);
  }
}
