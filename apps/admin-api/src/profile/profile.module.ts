import { Module } from '@nestjs/common';
import { ProfileService } from './profile.service.js';
import { ProfileController } from './profile.controller.js';
import { PrismaModule } from '@app/database';

@Module({
  imports: [PrismaModule],
  controllers: [ProfileController],
  providers: [ProfileService]
})
export class ProfileModule {}
