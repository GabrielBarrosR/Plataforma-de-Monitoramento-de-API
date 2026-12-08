import { Injectable, NotFoundException } from '@nestjs/common';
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

    async edit(id: string, dto: Partial<registerApiDto>): Promise<RegisterApiDocument | null> {
        const result = await this.registerApiSchema.findByIdAndUpdate(id, {$set: dto}, {after: true})
        if (!result) throw new NotFoundException('Endpoint não encontrado')
        return result
    }

    async delete(id: string): Promise<RegisterApiDocument | null> {
        return this.registerApiSchema.findByIdAndDelete(id)
    }
}
