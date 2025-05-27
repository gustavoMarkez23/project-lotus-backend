import { EnvConfigService } from '@/infra/config/env-config/env-config.service'
import { type DynamicModule, Module } from '@nestjs/common'
import { ConfigModule, type ConfigModuleOptions } from '@nestjs/config'
import { join } from 'path'

@Module({
  imports: [ConfigModule],
  providers: [EnvConfigService],
  exports: [EnvConfigService]
})
export class EnvConfigModule {
  static forRoot (options?: ConfigModuleOptions): DynamicModule {
    return {
      module: EnvConfigModule,
      imports: [
        ConfigModule.forRoot({
          ...options,
          envFilePath: [join(__dirname, `../../../../.env${process.env.NODE_ENV}`)]
        })
      ],
      providers: [EnvConfigService],
      exports: [EnvConfigService]
    }
  }
}
