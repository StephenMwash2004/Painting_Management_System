import { Test, TestingModule } from '@nestjs/testing';
import { QuaotationsService } from './quaotations.service.js';

describe('QuaotationsService', () => {
  let service: QuaotationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [QuaotationsService],
    }).compile();

    service = module.get<QuaotationsService>(QuaotationsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
