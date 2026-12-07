import { Module } from '@nestjs/common';
import { RegisterApiController } from './controller/register-api.controller';
import { RegisterApiService } from './service/register-api.service';
import { MongooseModule } from '@nestjs/mongoose';
import { RegisterApi, registerApiSchema } from './schema/register-api.schema';

@Module({
  imports: [MongooseModule.forFeature([{
    name: RegisterApi.name,
    schema: registerApiSchema
}])],
  controllers: [RegisterApiController],
  providers: [RegisterApiService]
})
export class RegisterApiModule {}
