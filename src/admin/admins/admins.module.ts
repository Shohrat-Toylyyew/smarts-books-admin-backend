import { Module } from '@nestjs/common';
import { AdminsService } from './admins.service.js';
import { AdminsController } from './admins.controller.js';

@Module({
  controllers: [AdminsController],
  providers: [AdminsService]
})
export class AdminsModule {}
