import { Body, Controller, Post } from '@nestjs/common';
import { registerApiDto } from '../dto/register-api.dto';
import { RegisterApiDocument } from '../schema/register-api.schema';
import { RegisterApiService } from '../service/register-api.service';

@Controller('register-api')
export class RegisterApiController {
    constructor(private readonly registerApiService: RegisterApiService) {}

    @Post()
    async create(@Body()body: registerApiDto): Promise<RegisterApiDocument> {
        return this.registerApiService.create(body)
    }
}
