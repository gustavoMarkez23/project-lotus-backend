import { Injectable } from '@nestjs/common'
import { type EnvConfig } from './env-config.interface'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class EnvConfigService implements EnvConfig {
  constructor (private readonly configService: ConfigService) {}
  getAppPort (): number {
    return 1
  }

  getNodeEnv (): string {
    return ''
  }
}
