import { Test, TestingModule } from '@nestjs/testing';
import { RegisterApiController } from './controller/register-api.controller';

describe('RegisterApiController', () => {
  let controller: RegisterApiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RegisterApiController],
    }).compile();

    controller = module.get<RegisterApiController>(RegisterApiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
