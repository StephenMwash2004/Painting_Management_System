import { Test, TestingModule } from '@nestjs/testing';
import { PaintersService } from './painters.service.js';

describe('PaintersService', () => {
  let service: PaintersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PaintersService],
    }).compile();

    service = module.get<PaintersService>(PaintersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
