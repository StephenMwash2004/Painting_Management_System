import { Module } from '@nestjs/common';
import { PaintersController } from './painters.controller.js';
import { PaintersService } from './painters.service.js';

@Module({
  controllers: [PaintersController],
  providers: [PaintersService]
})
export class PaintersModule {}
