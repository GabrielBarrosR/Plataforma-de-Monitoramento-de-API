import { Test, TestingModule } from '@nestjs/testing';
import { RegisterApiService } from './register-api.service';

describe('RegisterApiService', () => {
  let service: RegisterApiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RegisterApiService],
    }).compile();

    service = module.get<RegisterApiService>(RegisterApiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
