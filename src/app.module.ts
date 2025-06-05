import { Module } from '@nestjs/common'
import { EnvConfigModule } from '@/infra/modules/common/env-config.module'
import { DatabaseModule } from '@/infra/modules/common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'

@Module({
  imports: [EnvConfigModule.forRoot(), DatabaseModule],
  controllers: [],
  providers: [PrismaService]
})
export class AppModule {}
