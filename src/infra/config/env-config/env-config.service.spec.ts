import { EnvConfigModule } from '@/infra/modules/common/env-config.module'
import { Test, type TestingModule } from '@nestjs/testing'

describe('EnvConfigService', () => {
  let sut: EnvConfigModule
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [EnvConfigModule.forRoot()],
      providers: [EnvConfigModule]
    }).compile()

    sut = module.get<EnvConfigModule>(EnvConfigModule)
  })

  test('Should be defined', () => {
    expect(sut).toBeDefined()
  })
})
