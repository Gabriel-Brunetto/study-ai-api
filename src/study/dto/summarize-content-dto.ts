import { IsString } from 'class-validator'

export class SummarizeContentDTO{
    @IsString()
    content: string
}