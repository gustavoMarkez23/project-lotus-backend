import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockCompraEntity } from '@/domain/mocks'
import { CompraPrismaRepository } from '@/infra/database/repositories/compra/compra-prisma-repository'

describe('ProdutoPrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: CompraPrismaRepository
  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })
  beforeEach(() => {
    sut = new CompraPrismaRepository(prismaService as any)
  })
  describe('create()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.produto.create.mockImplementationOnce(throwError)
      const promise = sut.create(mockCompraEntity())
      await expect(promise).rejects.toThrow()
    })
    test('Should return a CompraEntity on success', async () => {
      const mockCompra = mockCompraEntity()
      prismaMock.compra.create.mockResolvedValueOnce(mockCompra as any)
      const compra = await sut.create(mockCompra)
      expect(compra).toBeTruthy()
      expect(compra.idNaturezaOperacao).toEqual(compra.idNaturezaOperacao)
      expect(compra.dataCompra).toEqual(compra.dataCompra)
      expect(compra.metodoPagamento).toEqual(compra.metodoPagamento)
      expect(compra.situacao).toEqual(compra.situacao)
      expect(compra.createdAt).toEqual(compra.createdAt)
    })
  })
})
