import { Module } from '@nestjs/common';
import { PrismaModule } from '@app/database';
import { SeriesService } from './series.service.js';
import { SeriesController } from './series.controller.js';

@Module({
  imports: [PrismaModule],
  controllers: [SeriesController],
  providers: [SeriesService]
})
export class SeriesModule {}
