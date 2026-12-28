import { Module } from '@nestjs/common';
import { StudyService } from './study.service';
import { StudyController } from './study.controller';
import OpenAI from 'openai';

@Module({
  providers: [StudyService, OpenAI],
  controllers: [StudyController]
})
export class StudyModule {}
