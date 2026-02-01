import { Module } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { HelpersService } from '../helpers/helpers.service';
import { HttpModule } from '@nestjs/axios';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';

@Module({
  imports: [HttpModule],
  controllers: [CoursesController],
  providers: [PrismaService, HelpersService, CoursesService],
})
export class CoursesModule {}
