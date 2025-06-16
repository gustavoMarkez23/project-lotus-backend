import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockProdutoEntity, mockProdutoProps } from '@/domain/mocks'
import { type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { ProdutoPrismaRepository } from '@/infra/database/repositories/produtos/produto-prisma-repository'

const createProdutoMock = (): CreateProdutoRepositoryDto => ({
  ...mockProdutoProps({}),
  active: true,
  createdAt: new Date(),
  deletedAt: new Date(),
  updatedAt: new Date()
})
describe('ProdutoPrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: ProdutoPrismaRepository
  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })
  beforeEach(() => {
    sut = new ProdutoPrismaRepository(prismaService as any)
  })
  describe('create()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.produto.create.mockImplementationOnce(throwError)
      const promise = sut.create(mockProdutoEntity())
      await expect(promise).rejects.toThrow()
    })
    test('Should return a ProdutoEntity on success', async () => {
      const mockProduto = createProdutoMock()
      prismaMock.produto.create.mockResolvedValueOnce(mockProduto as any)
      const produto = await sut.create(mockProduto)
      expect(produto).toBeTruthy()
      expect(produto.descricao).toEqual(mockProduto.descricao)
      expect(produto.createdAt).toEqual(mockProduto.createdAt)
    })
  })
})
