import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockLocalEstoqueEntity } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { type CreateLocalEstoqueRepositoryDto } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { LocalEstoquePrismaRepository } from '@/infra/database/repositories/local-estoque/local-estoque-prisma-repository'

const createLocalEstoqueMock = (): CreateLocalEstoqueRepositoryDto => ({
  descricao: faker.person.firstName(),
  active: true,
  createdAt: new Date(),
  deletedAt: new Date(),
  updatedAt: new Date()
})
describe('LocalEstoquePrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: LocalEstoquePrismaRepository
  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })
  beforeEach(() => {
    sut = new LocalEstoquePrismaRepository(prismaService as any)
  })
  describe('create()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.localEstoque.create.mockImplementationOnce(throwError)
      const promise = sut.create(mockLocalEstoqueEntity())
      await expect(promise).rejects.toThrow()
    })
    test('Should return a LocalEstoqueEntity on success', async () => {
      const mockLocalEstoque = createLocalEstoqueMock()
      prismaMock.localEstoque.create.mockResolvedValueOnce(mockLocalEstoque as any)
      const localEstoque = await sut.create(mockLocalEstoque)
      expect(localEstoque).toBeTruthy()
      expect(localEstoque.descricao).toEqual(mockLocalEstoque.descricao)
      expect(localEstoque.createdAt).toEqual(mockLocalEstoque.createdAt)
    })
  })
})
