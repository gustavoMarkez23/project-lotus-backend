import { Module } from '@nestjs/common'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { ModuleEstoque } from '@/presentation/modules/module-estoque.module'
import { EnvConfigModule } from '@/presentation/modules/module-common/env-config.module'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { ModuleCommon } from '@/presentation/modules/module-common.module'

@Module({
  imports: [EnvConfigModule.forRoot(), DatabaseModule, ModuleEstoque, ModuleCommon],
  controllers: [],
  providers: [PrismaService]
})
export class AppModule {}
