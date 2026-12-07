import { Injectable } from '@nestjs/common';
import { RegisterApi, RegisterApiDocument } from '../schema/register-api.schema';
import { Model } from 'mongoose';
import { registerApiDto } from '../dto/register-api.dto';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class RegisterApiService {
    constructor(@InjectModel(RegisterApi.name)private readonly registerApiSchema: Model<RegisterApiDocument>) {}

    async create(dto: registerApiDto): Promise<RegisterApiDocument> {
        return this.registerApiSchema.create(dto)
    }
}
