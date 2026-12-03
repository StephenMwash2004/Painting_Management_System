import { Test, TestingModule } from '@nestjs/testing';
import { PaintersController } from './painters.controller.js';

describe('PaintersController', () => {
  let controller: PaintersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PaintersController],
    }).compile();

    controller = module.get<PaintersController>(PaintersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
