import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockProdutoEntity, mockProdutoProps } from '@/domain/mocks'
import { type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { ProdutoPrismaRepository } from '@/infra/database/repositories/produtos/produto-prisma-repository'
import { faker } from '@faker-js/faker'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { Decimal } from '@prisma/client/runtime/library'
import { type Produto } from '@prisma/client'
import { ProdutoSearchParams } from '@/application/shared/search/produto/produto-search-params'

const mapperModelProduto = (entity: ProdutoEntity, fakeId: number): Produto => {
  const { valorVendaVista, valorVendaPrazo, valorCusto, margemLucro, ...data } = entity.toJSON()
  return {
    ...data,
    deletedAt: null,
    id: fakeId,
    valorVendaVista: new Decimal(valorVendaVista),
    valorVendaPrazo: new Decimal(valorVendaPrazo),
    valorCusto: new Decimal(valorCusto),
    margemLucro: new Decimal(margemLucro)
  }
}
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
    sut = new ProdutoPrismaRepository(unitOfWorkMock, prismaService as any)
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
  describe('findUnique()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.produto.findUnique.mockImplementationOnce(throwError)
      const entity = mockProdutoEntity()
      const promise = sut.findById(Number(entity.id))
      await expect(promise).rejects.toThrow()
    })
    test('Should returns null if entity not found', async () => {
      prismaMock.produto.findUnique.mockResolvedValue(null)
      const output = await sut.findById(fakeId)
      expect(output).toBeNull()
    })
    test('Should finds a entity by id', async () => {
      const entity = new ProdutoEntity(mockProdutoProps({ id: fakeId }))
      prismaMock.produto.findUnique.mockResolvedValue(mapperModelProduto(entity, fakeId))
      const output = await sut.findById(fakeId)
      expect(output).toBeTruthy()
      expect(output?.toJSON()).toStrictEqual(entity.toJSON())
    })
  })
  describe('findManyById()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.produto.findMany.mockImplementationOnce(throwError)
      const entities = [
        mockProdutoEntity(),
        mockProdutoEntity(),
        mockProdutoEntity()
      ]
      const promise = sut.findManyById(entities.map(entity => Number(entity.id)))
      await expect(promise).rejects.toThrow()
    })
    test('Should returns empty if entity not found', async () => {
      prismaMock.produto.findMany.mockResolvedValue([])
      const output = await sut.findManyById([fakeId])
      expect(output).toHaveLength(0)
    })
    test('Should finds a entities by list id', async () => {
      const entity = new ProdutoEntity(mockProdutoProps({ id: fakeId }))
      prismaMock.produto.findMany.mockResolvedValue([mapperModelProduto(entity, fakeId)])
      const output = await sut.findManyById([fakeId])
      expect(output).toBeTruthy()
      expect(output[0]?.toJSON()).toStrictEqual(entity.toJSON())
    })
  })
  describe('update()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.produto.update.mockImplementationOnce(throwError)
      const entity = new ProdutoEntity(mockProdutoProps({ id: fakeId }))
      const promise = sut.update(entity, fakeId)
      await expect(promise).rejects.toThrow()
    })
    test('Should update a entity', async () => {
      const mockEntity = mockProdutoEntity()
      prismaMock.produto.update.mockResolvedValue(mapperModelProduto(mockEntity, fakeId))
      await sut.update(mockEntity, fakeId)
    })
  })
  describe('search()', () => {
    test('Should throw if prisma transaction throw', async () => {
      prismaMock.$transaction.mockImplementationOnce(throwError)
      const searchParams = new ProdutoSearchParams({ page: 1 })
      const promise = sut.search(searchParams)
      await expect(promise).rejects.toThrow()
    })
    test('Should return ProdutoSearchResult on success without joins', async () => {
      const searchParams = new ProdutoSearchParams({ page: 1, perPage: 10 })
      const mockEntity = mockProdutoEntity()
      const prismaModel = mapperModelProduto(mockEntity, fakeId)

      prismaMock.produto.count.mockResolvedValue(1)
      prismaMock.produto.findMany.mockResolvedValue([prismaModel])
      prismaMock.$transaction.mockResolvedValueOnce([1, [prismaModel]])

      const result = await sut.search(searchParams)

      expect(result).toBeTruthy()
      expect(result.items).toHaveLength(1)
      expect(result.total).toBe(1)
      expect(result.currentPage).toBe(searchParams.page)
      expect(result.perPage).toBe(searchParams.perPage)
      expect(result.sort).toBe(searchParams.sort)
      expect(result.sortDir).toBe(searchParams.sortDir)
    })
    test('Should include grupo and marca when joins include them', async () => {
      const searchParams = new ProdutoSearchParams({ page: 1, joins: ['grupo', 'marca'] })
      const mockEntity = mockProdutoEntity()
      const prismaModel = mapperModelProduto(mockEntity, fakeId)

      prismaMock.produto.count.mockResolvedValue(1)
      prismaMock.produto.findMany.mockResolvedValue([prismaModel])
      prismaMock.$transaction.mockResolvedValueOnce([1, [prismaModel]])

      await sut.search(searchParams)

      const calls = prismaMock.produto.findMany.mock.calls[0][0]
      expect(calls?.include).toEqual({ grupo: true, marca: true })
    })
    test('Should ignore unknown joins and only include allowed fields', async () => {
      const searchParams = new ProdutoSearchParams({ page: 1, joins: ['unknown', 'grupo'] })
      const mockEntity = mockProdutoEntity()
      const prismaModel = mapperModelProduto(mockEntity, fakeId)

      prismaMock.produto.count.mockResolvedValue(1)
      prismaMock.produto.findMany.mockResolvedValue([prismaModel])
      prismaMock.$transaction.mockResolvedValueOnce([1, [prismaModel]])

      await sut.search(searchParams)

      const calls = prismaMock.produto.findMany.mock.calls[0][0]
      expect(calls?.include).toEqual({ grupo: true })
    })
    test('Should return a ProdutoSearchResult on success', async () => {
      const searchParams = new ProdutoSearchParams({ page: 1, perPage: 10 })
      const mockEntity = mockProdutoEntity()
      const prismaModel = { ...mockEntity.toJSON(), deletedAt: null }

      prismaMock.produto.count.mockResolvedValueOnce(1)
      prismaMock.produto.findMany.mockResolvedValueOnce([mapperModelProduto(new ProdutoEntity(prismaModel), Number(mockEntity.id))])

      const result = await sut.search(searchParams)

      expect(result).toBeTruthy()
      expect(result.items).toHaveLength(1)
      expect(result.total).toBe(1)
      expect(result.currentPage).toBe(searchParams.page)
      expect(result.perPage).toBe(searchParams.perPage)
      expect(result.sort).toBe(searchParams.sort)
      expect(result.sortDir).toBe(searchParams.sortDir)

      const item = result.items[0]
      expect(item).toBeInstanceOf(ProdutoEntity)
      expect(item.descricao).toBe(mockEntity.descricao)
    })
  })
})
