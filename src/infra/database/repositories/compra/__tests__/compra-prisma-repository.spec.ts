import { faker } from '@faker-js/faker'
import { Test } from '@nestjs/testing'
import { throwError } from '@/domain/errors/mock-shared'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockCompraEntity } from '@/domain/mocks'
import { CompraPrismaRepository } from '@/infra/database/repositories/compra/compra-prisma-repository'
import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { type Compra } from '@prisma/client'
import { Decimal } from '@prisma/client/runtime/library'

const mapperModelCompra = (entity: CompraEntity, fakeId: number): Compra => {
  const { valorDesconto, valorOutrasDespesas, valorFrete, ...data } = entity.toJSON()
  return {
    ...data,
    id: fakeId,
    valorDesconto: new Decimal(valorDesconto ?? 0),
    valorOutrasDespesas: new Decimal(valorOutrasDespesas ?? 0),
    valorFrete: new Decimal(valorFrete ?? 0)
  }
}
describe('ProdutoPrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: CompraPrismaRepository
  let fakeId: number
  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })
  beforeEach(() => {
    fakeId = faker.number.int()
    sut = new CompraPrismaRepository(unitOfWorkMock, prismaService as any)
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
  describe('update()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.compra.update.mockImplementationOnce(throwError)
      const promise = sut.update(mockCompraEntity(), fakeId)
      await expect(promise).rejects.toThrow()
    })
    test('Should update a entity', async () => {
      const mockEntity = mockCompraEntity()
      prismaMock.compra.update.mockResolvedValue(mapperModelCompra(mockEntity, fakeId))
      await sut.update(mockEntity, fakeId)
    })
  })
})
