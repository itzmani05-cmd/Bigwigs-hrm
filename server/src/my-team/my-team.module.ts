import { Module } from '@nestjs/common';
import { MyTeamController } from './my-team.controller';
import { MyTeamService } from './my-team.service';

@Module({
  controllers: [MyTeamController],
  providers: [MyTeamService],
  exports: [MyTeamService],
})
export class MyTeamModule {}
