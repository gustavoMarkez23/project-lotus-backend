import { Test } from '@nestjs/testing'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { EstoquePrismaRepository } from '@/infra/database/repositories/estoque/estoque-prisma-repository'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import { faker } from '@faker-js/faker'
import { throwError } from '@/domain/errors/mock-shared'
import { mockEstoqueEntity, mockEstoqueProps } from '@/domain/mocks/mocks-estoque'
import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { type Estoque } from '@prisma/client'
import { Decimal } from '@prisma/client/runtime/library'

const mapperModelEstoque = (entity: EstoqueEntity, fakeId: number): Estoque => {
  const { quantidade, ...data } = entity.toJSON()
  return {
    ...data,
    id: fakeId,
    quantidade: new Decimal(quantidade)
  }
}
describe('EstoquePrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: EstoquePrismaRepository
  let fakeIdProduto: number
  let fakeIdLocalEstoque: number
  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })
  beforeEach(() => {
    fakeIdProduto = faker.number.int()
    fakeIdLocalEstoque = faker.number.int()
    sut = new EstoquePrismaRepository(unitOfWorkMock, prismaService as any)
  })
  describe('save()', () => {
    test('Should throw if prisma throws', async () => {
      prismaMock.estoque.upsert.mockImplementationOnce(throwError)
      const entity = mockEstoqueEntity()
      const promise = sut.save(entity)
      await expect(promise).rejects.toThrow()
    })

    test('Should return an EstoqueEntity on success', async () => {
      const entity = new EstoqueEntity(mockEstoqueProps({
        idProduto: fakeIdProduto,
        idLocalEstoque: fakeIdLocalEstoque
      }))
      prismaMock.estoque.upsert.mockResolvedValueOnce(mapperModelEstoque(entity, faker.number.int()))
      const result = await sut.save(entity)
      expect(result).toBeInstanceOf(EstoqueEntity)
      expect(result.idProduto).toBe(fakeIdProduto)
      expect(result.idLocalEstoque).toBe(fakeIdLocalEstoque)
      expect(result.quantidade).toEqual(entity.quantidade)
    })
  })
  describe('findByProdutoAndLocal()', () => {
    test('Should throw if prisma throws', async () => {
      prismaMock.estoque.findFirst.mockImplementationOnce(throwError)
      const promise = sut.findByProdutoAndLocal(fakeIdProduto, fakeIdLocalEstoque)
      await expect(promise).rejects.toThrow()
    })
    test('Should return null if not found', async () => {
      prismaMock.estoque.findFirst.mockResolvedValueOnce(null)
      const result = await sut.findByProdutoAndLocal(fakeIdProduto, fakeIdLocalEstoque)
      expect(result).toBeNull()
    })
    test('Should return an EstoqueEntity if found', async () => {
      const entity = new EstoqueEntity(mockEstoqueProps({
        idProduto: fakeIdProduto,
        idLocalEstoque: fakeIdLocalEstoque
      }))
      prismaMock.estoque.findFirst.mockResolvedValueOnce(mapperModelEstoque(entity, faker.number.int()))

      const result = await sut.findByProdutoAndLocal(fakeIdProduto, fakeIdLocalEstoque)
      expect(result).toBeInstanceOf(EstoqueEntity)
      expect(result?.idProduto).toBe(fakeIdProduto)
      expect(result?.idLocalEstoque).toBe(fakeIdLocalEstoque)
    })
  })
})
