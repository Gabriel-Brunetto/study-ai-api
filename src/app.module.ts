import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { StudyModule } from './study/study.module';

@Module({
  controllers: [AppController],
  providers: [AppService],
  imports: [StudyModule, ConfigModule.forRoot({
    isGlobal: true
  })],
})
export class AppModule {}
