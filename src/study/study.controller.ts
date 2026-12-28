import { Controller, Post, Body } from '@nestjs/common';
import { StudyService } from './study.service';
import { AskContentDTO } from './dto/ask-content-dto';
import { SummarizeContentDTO } from './dto/summarize-content-dto';
import { ExercisesContentDTO } from './dto/exercises-content.dto';

@Controller('study')
export class StudyController {

    constructor(
        private openai: StudyService
    ){}

    @Post('/ask')
    async ask(@Body() body: AskContentDTO){
        return this.openai.ask(body.question)
    }

    @Post('/summarize')
    async summarize(@Body() body: SummarizeContentDTO){
        return this.openai.summarize(body.content)
    }

    @Post('/exercises')
    async exercises(@Body() body: ExercisesContentDTO){
        return this.openai.exercises(body.topic, body.difficulty, body.count)
    }

}
