import { Test, TestingModule } from '@nestjs/testing';
import { QuaotationsController } from './quaotations.controller.js';

describe('QuaotationsController', () => {
  let controller: QuaotationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [QuaotationsController],
    }).compile();

    controller = module.get<QuaotationsController>(QuaotationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
