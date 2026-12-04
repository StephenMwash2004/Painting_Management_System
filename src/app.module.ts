import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import { CustomersModule } from './customers/customers.module.js';
import { PaintersModule } from './painters/painters.module.js';
import { JobsModule } from './jobs/jobs.module.js';
import { QuaotationsController } from './quaotations/quaotations.controller.js';
import { QuaotationsService } from './quaotations/quaotations.service.js';
import { PaymentsModule } from './payments/payments.module.js';
import { MaterialsModule } from './materials/materials.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { QuaotationsModule } from './quaotations/quaotations.module.js';
import { AdminModule } from './admin/admin.module.js';
import { JobAssignmentsModule } from './job-assignments/job-assignments.module.js';
import { ConfigModule } from '@nestjs/config';


export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'wall-painting-management',
    }),
    AuthModule,
    UsersModule,
    CustomersModule,
    PaintersModule,
    JobsModule,
    PaymentsModule,
    MaterialsModule,
    PrismaModule,
    QuaotationsModule,
    AdminModule,
    JobAssignmentsModule,
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [QuaotationsController],
  providers: [QuaotationsService],
  
})
export class AppModule {}
