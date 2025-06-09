import { type DynamicModule, Module } from '@nestjs/common'
import { ConfigModule, type ConfigModuleOptions } from '@nestjs/config'
import { EnvConfigService } from '@/infra/config/env-config/env-config.service'
import { join } from 'path'

@Module({})
export class EnvConfigModule {
  static forRoot (options?: ConfigModuleOptions): DynamicModule {
    return {
      module: EnvConfigModule,
      imports: [
        ConfigModule.forRoot({
          ...options,
          isGlobal: true,
          envFilePath: [join(__dirname, `../../../../.env.${process.env.NODE_ENV ?? 'development'}`)]
        })
      ],
      providers: [EnvConfigService],
      exports: [EnvConfigService]
    }
  }
}
