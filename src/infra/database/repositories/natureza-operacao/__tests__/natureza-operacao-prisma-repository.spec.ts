import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { faker } from '@faker-js/faker'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { NaturezaOperacaoPrismaRepository } from '@/infra/database/repositories/natureza-operacao/natureza-operacao-prisma-repository'
import { type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { mockNaturezaOperacaoEntity } from '@/domain/mocks'

const createNaturezaOperacaoMock = (): CreateNaturezaOperacaoRepositoryDto => ({
  descricao: faker.person.firstName(),
  cfop: faker.string.alpha({ length: { min: 4, max: 4 } }),
  active: true,
  createdAt: new Date(),
  deletedAt: new Date(),
  updatedAt: new Date()
})
describe('NaturezaOperacaoPrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: NaturezaOperacaoPrismaRepository
  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })
  beforeEach(() => {
    sut = new NaturezaOperacaoPrismaRepository(prismaService as any)
  })
  describe('create()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.naturezaOperacao.create.mockImplementationOnce(throwError)
      const promise = sut.create(mockNaturezaOperacaoEntity())
      await expect(promise).rejects.toThrow()
    })
    test('Should return a NaturezaOperacaoEntity on success', async () => {
      const mockNaturezaOperacao = createNaturezaOperacaoMock()
      prismaMock.naturezaOperacao.create.mockResolvedValueOnce(mockNaturezaOperacao as any)
      const naturezaOperacao = await sut.create(mockNaturezaOperacao)
      expect(naturezaOperacao).toBeTruthy()
      expect(naturezaOperacao.cfop).toEqual(mockNaturezaOperacao.cfop)
      expect(naturezaOperacao.descricao).toEqual(mockNaturezaOperacao.descricao)
      expect(naturezaOperacao.createdAt).toEqual(mockNaturezaOperacao.createdAt)
    })
  })
})
