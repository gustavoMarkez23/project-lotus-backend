import { Module } from '@nestjs/common'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { ModuleEstoque } from '@/infra/modules/module-estoque.module'
import { EnvConfigModule } from '@/infra/modules/module-common/env-config.module'
import { DatabaseModule } from '@/infra/modules/module-common/database.module'
import { ModuleCommon } from '@/infra/modules/module-common.module'

@Module({
  imports: [EnvConfigModule.forRoot(), DatabaseModule, ModuleEstoque, ModuleCommon],
  controllers: [],
  providers: [PrismaService]
})
export class AppModule {}
