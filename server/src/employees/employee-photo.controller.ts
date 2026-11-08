import {
  BadRequestException,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Res,
  UploadedFile,
  UseFilters,
  UseGuards,
  UseInterceptors,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import type { Response } from 'express';
import { AuditService } from '../audit/audit.service';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import { MulterExceptionFilter } from '../tasks/multer-exception.filter';
import { photoMulterOptions } from './documents.storage';
import { EmployeePhotoService } from './employee-photo.service';
import { VerifiedUploadPipe } from '../common/verified-upload.pipe';

// Any signed-in user may see colleagues' photos (they appear across the app);
// changing one is checked in the service (own photo, or employees:update).
@ApiTags('employee-photo')
@UseGuards(JwtAuthGuard)
@Controller('employees/:employeeId/photo')
export class EmployeePhotoController {
  constructor(
    private readonly photoService: EmployeePhotoService,
    private readonly auditService: AuditService,
  ) {}

  /** Redirects to the image itself, so this URL works directly as an <img src>. */
  @Get()
  async get(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @Res() res: Response,
  ) {
    // helmet's default is `same-origin`, which makes the browser refuse to show
    // this as an <img> when the web app and the API live on different origins
    // (localhost:5173 vs :3000, or Vercel vs Render). The endpoint still needs
    // the login cookie, so allowing cross-origin embedding here is safe.
    res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
    const url = await this.photoService.getPhotoUrl(employeeId);
    if (!url) throw new NotFoundException('No profile photo');
    // The client puts the photo's key in the URL, so a new photo is a new URL
    // and the browser may reuse this redirect while the signed URL is valid.
    res.setHeader('Cache-Control', 'private, max-age=1800');
    res.redirect(302, url);
  }

  @Post()
  @ApiConsumes('multipart/form-data')
  @UseFilters(MulterExceptionFilter)
  @UseInterceptors(FileInterceptor('file', photoMulterOptions))
  async upload(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @UploadedFile(VerifiedUploadPipe) file: Express.Multer.File | undefined,
    @CurrentUser() currentUser: User,
  ) {
    if (!file) throw new BadRequestException('An image is required');
    const result = await this.photoService.upload(
      employeeId,
      file,
      currentUser,
    );
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'EMPLOYEE_PHOTO_UPDATED',
      entityType: 'Employee',
      entityId: employeeId,
    });
    return result;
  }

  @Delete()
  async remove(
    @Param('employeeId', ParseUUIDPipe) employeeId: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.photoService.remove(employeeId, currentUser);
    await this.auditService.log({
      actorId: currentUser.id,
      action: 'EMPLOYEE_PHOTO_REMOVED',
      entityType: 'Employee',
      entityId: employeeId,
    });
    return { message: 'Photo removed' };
  }
}
