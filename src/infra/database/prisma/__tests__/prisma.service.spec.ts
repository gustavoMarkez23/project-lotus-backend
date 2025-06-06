import { Test, type TestingModule } from '@nestjs/testing'
import { PrismaService } from '@/infra/database/prisma/prisma.service'

describe('PrismaService', () => {
  let prismaService: PrismaService

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PrismaService]
    }).compile()

    prismaService = module.get<PrismaService>(PrismaService)
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  test('should be defined', () => {
    expect(prismaService).toBeDefined()
  })

  describe('onModuleInit', () => {
    test('should call $connect', async () => {
      const connectSpy = jest.spyOn(prismaService, '$connect').mockResolvedValueOnce(undefined)

      await prismaService.onModuleInit()

      expect(connectSpy).toHaveBeenCalledTimes(1)
    })
  })

  describe('onModuleDestroy', () => {
    test('should call $disconnect', async () => {
      const disconnectSpy = jest.spyOn(prismaService, '$disconnect').mockResolvedValueOnce(undefined)

      await prismaService.onModuleDestroy()

      expect(disconnectSpy).toHaveBeenCalledTimes(1)
    })
  })
})
