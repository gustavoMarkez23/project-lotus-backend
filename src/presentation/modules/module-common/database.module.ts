import { type DynamicModule, Module } from '@nestjs/common'
import { EnvConfigModule } from '@/presentation/modules/module-common/env-config.module'
import { EnvConfigService } from '@/infra/config/env-config/env-config.service'
import { type PrismaClient } from '@prisma/client'
import { PrismaService } from '@/infra/database/prisma/prisma.service'

@Module({
  imports: [EnvConfigModule.forRoot()],
  providers: [EnvConfigService, PrismaService],
  exports: [PrismaService]
})
export class DatabaseModule {
  static forTest (prismaClient: PrismaClient): DynamicModule {
    return {
      module: DatabaseModule,
      providers: [
        {
          provide: PrismaService,
          useFactory: () => prismaClient as PrismaService
        }
      ]
    }
  }
}
