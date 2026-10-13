import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Res,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { IsIn } from 'class-validator';
import { CurrentUser } from '../../auth/current-user.decorator';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import type { User } from '../../../generated/prisma/client';
import { PermissionsGuard } from '../../rbac/permissions.guard';
import { RequirePermissions } from '../../rbac/require-permissions.decorator';
import { ExitLettersService } from './exit-letters.service';

class LetterTypeParam {
  @IsIn(['RELIEVING', 'EXPERIENCE'])
  type: 'RELIEVING' | 'EXPERIENCE';
}

@ApiTags('exits')
@UseGuards(JwtAuthGuard, PermissionsGuard)
@Controller('exits/:id/letters')
export class ExitLettersController {
  constructor(private readonly letters: ExitLettersService) {}

  @Get()
  @RequirePermissions('exit:manage')
  list(@Param('id', ParseUUIDPipe) id: string) {
    return this.letters.list(id);
  }

  @Post(':type')
  @RequirePermissions('exit:manage')
  issue(
    @Param('id', ParseUUIDPipe) id: string,
    @Param() { type }: LetterTypeParam,
    @CurrentUser() currentUser: User,
  ) {
    return this.letters.issue(id, type, currentUser.id);
  }

  @Get(':type/pdf')
  @RequirePermissions('exit:manage')
  async pdf(
    @Param('id', ParseUUIDPipe) id: string,
    @Param() { type }: LetterTypeParam,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { buffer, fileName } = await this.letters.render(id, type);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `inline; filename="${fileName}"`);
    return new StreamableFile(buffer);
  }
}
