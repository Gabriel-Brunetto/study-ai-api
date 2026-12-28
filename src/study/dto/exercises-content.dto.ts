import { IsNumber, IsString } from "class-validator";

export class ExercisesContentDTO{
    @IsString()
    topic: string

    @IsString()
    difficulty: string

    @IsNumber()
    count: number
}