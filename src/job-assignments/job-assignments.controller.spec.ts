import { Test, TestingModule } from '@nestjs/testing';
import { JobAssignmentsController } from './job-assignments.controller.js';

describe('JobAssignmentsController', () => {
  let controller: JobAssignmentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [JobAssignmentsController],
    }).compile();

    controller = module.get<JobAssignmentsController>(JobAssignmentsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
