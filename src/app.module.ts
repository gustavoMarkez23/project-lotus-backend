import { Module } from '@nestjs/common'
import { EnvConfigModule } from '@/infra/modules/common/env-config.module'

@Module({
  imports: [EnvConfigModule],
  controllers: [],
  providers: []
})
export class AppModule {}
