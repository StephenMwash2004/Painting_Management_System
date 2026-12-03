import { Module } from '@nestjs/common';
import { QuaotationsController } from './quaotations.controller.js';
import { QuaotationsService } from './quaotations.service.js';

@Module({
    controllers:[QuaotationsController],
    providers:[QuaotationsService],
})
export class QuaotationsModule {}
