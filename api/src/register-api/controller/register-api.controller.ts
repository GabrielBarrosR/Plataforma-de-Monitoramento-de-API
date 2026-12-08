import { Body, Controller, Delete, Param, Post, Put, UseGuards } from '@nestjs/common';
import { registerApiDto } from '../dto/register-api.dto';
import { RegisterApiDocument } from '../schema/register-api.schema';
import { RegisterApiService } from '../service/register-api.service';
import { ObjectIdPipe } from '../pipes/objectId.pipe';
import { AuthGuard } from '@nestjs/passport';
import { JwtAuthGuard } from 'src/auth/guard/auth.guard';

@Controller('register-api')
export class RegisterApiController {
    constructor(private readonly registerApiService: RegisterApiService) {}

    @UseGuards(JwtAuthGuard)
    @Post()
    async create(@Body()body: registerApiDto): Promise<RegisterApiDocument> {
        return this.registerApiService.create(body)
    }

    @UseGuards(JwtAuthGuard)
    @Put(':id')
    async edit(@Body()body: Partial<registerApiDto>, @Param('id', ObjectIdPipe)id: string): Promise<RegisterApiDocument | null> {
        return this.registerApiService.edit(id, body)
    }

    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    async delete(@Param('id', ObjectIdPipe)id: string): Promise<RegisterApiDocument | null> {
        return this.registerApiService.delete(id)
    }
}
