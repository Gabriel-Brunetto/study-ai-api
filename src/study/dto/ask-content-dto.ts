import { IsString } from 'class-validator'

export class AskContentDTO{

    @IsString()
    question: string

}