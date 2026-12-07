import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { timeToExecute } from '../enum/create-register-api.enum'
import { HydratedDocument } from 'mongoose'

@Schema()
export class RegisterApi {
    @Prop()
    endpoint: string

    @Prop()
    TTL?: Date

    @Prop()
    timeToExecute: timeToExecute
}

export type RegisterApiDocument = HydratedDocument<RegisterApi>;
export const registerApiSchema = SchemaFactory.createForClass(RegisterApi) 