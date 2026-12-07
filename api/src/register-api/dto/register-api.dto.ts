import { IsDate, IsEnum, IsUrl, IsOptional } from "class-validator";
import { timeToExecute } from "../enum/create-register-api.enum";
import { Type } from "class-transformer"

export class registerApiDto {
    @IsUrl()
    endpoint: string

    @IsOptional()
    @Type(() => Date)
    @IsDate()
    TTL?: Date;

    @IsEnum(timeToExecute)
    timeToExecute: timeToExecute
}