import { Injectable } from '@nestjs/common';
import { OpenAI } from 'openai'

@Injectable()
export class StudyService {
    constructor(
        private openai: OpenAI
    ){}

    async ask( question:string ){
        const ask = await this.openai.responses.create({
            model: "gpt-6-luna",
            input: question,
        })

        return 'Resposta: ' + ask.output_text
    }

    async summarize( content: string){
        const summarize = await this.openai.responses.create({
            model: "gpt-6-luna",
            input: content,
            instructions: "Resuma de forma breve o conteudo digitado"
        })

        return 'Resposta: ' + summarize.output_text
    }

    async exercises( topic: string, difficulty: string, count: number){
        const exercises = await this.openai.responses.create({
            model: "gpt-6-luna",
            input: topic,
            instructions: `Gere ${count} perguntas com o nivel de dificuldade ${difficulty}`
        })

        return exercises.output_text
    }
}
