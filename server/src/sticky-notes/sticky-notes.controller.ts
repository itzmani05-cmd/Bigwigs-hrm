import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../auth/current-user.decorator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import type { User } from '../../generated/prisma/client';
import {
  CreateStickyNoteDto,
  ImportStickyNotesDto,
  QueryStickyNotesDto,
  UpdateStickyNoteDto,
} from './dto/sticky-notes.dto';
import { StickyNotesService } from './sticky-notes.service';

@ApiTags('sticky-notes')
@UseGuards(JwtAuthGuard)
@Controller('sticky-notes')
export class StickyNotesController {
  constructor(private readonly notes: StickyNotesService) {}

  @Get()
  list(@Query() query: QueryStickyNotesDto, @CurrentUser() currentUser: User) {
    return this.notes.list(currentUser.id, query.archived);
  }

  @Post()
  create(@Body() dto: CreateStickyNoteDto, @CurrentUser() currentUser: User) {
    return this.notes.create(currentUser.id, dto);
  }

  @Post('import')
  @HttpCode(HttpStatus.OK)
  import(@Body() dto: ImportStickyNotesDto, @CurrentUser() currentUser: User) {
    return this.notes.import(currentUser.id, dto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateStickyNoteDto,
    @CurrentUser() currentUser: User,
  ) {
    return this.notes.update(currentUser.id, id, dto);
  }

  @Delete(':id')
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: User,
  ) {
    await this.notes.remove(currentUser.id, id);
    return { message: 'Note deleted' };
  }
}
