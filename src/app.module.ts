import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { ClientModule } from './client/client.module.js';
import { AdminModule } from './admin/admin.module.js';
import { BookFilesModule } from './book-files/book-files.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, cache: true }),
    PrismaModule,
    ClientModule,
    AdminModule,
    BookFilesModule
  ]
})
export class AppModule {}
