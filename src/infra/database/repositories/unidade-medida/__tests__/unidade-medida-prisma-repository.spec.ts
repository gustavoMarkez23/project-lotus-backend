import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import { UnidadeMedidaPrismaRepository } from '@/infra/database/repositories/unidade-medida/unidade-medida-prisma-repository'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockUnidadeMedidaEntity, mockUnidadeMedidaProps } from '@/domain/mocks'
import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { faker } from '@faker-js/faker'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { UnidadeMedidaSearchParams } from '@/application/shared/search/unidade-medida/unidade-medida-search-params'

const createUnidadeMedidaMock = (): CreateUnidadeMedidaRepositoryDto => ({
  codigo: faker.string.alpha({ length: { min: 2, max: 2 } }),
  descricao: faker.person.firstName(),
  active: true,
  createdAt: new Date(),
  deletedAt: new Date(),
  updatedAt: new Date()
})
describe('UnidadeMedidaPrismaRepository', () => {
  const prismaService = prismaHelper
  let fakeCodigo: string
  let sut: UnidadeMedidaPrismaRepository
  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })
  beforeEach(() => {
    sut = new UnidadeMedidaPrismaRepository(unitOfWorkMock, prismaService as any)
    fakeCodigo = faker.string.alpha({ length: { min: 2, max: 2 } })
  })
  describe('create()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.unidadeMedida.create.mockImplementationOnce(throwError)
      const promise = sut.create(mockUnidadeMedidaEntity())
      await expect(promise).rejects.toThrow()
    })
    test('Should return a UnidadeMedidaEntity on success', async () => {
      const mockUnidadeMedida = createUnidadeMedidaMock()
      prismaMock.unidadeMedida.create.mockResolvedValueOnce(mockUnidadeMedida as any)
      const unidadeMedida = await sut.create(mockUnidadeMedida)
      expect(unidadeMedida).toBeTruthy()
      expect(unidadeMedida.codigo).toEqual(mockUnidadeMedida.codigo)
      expect(unidadeMedida.descricao).toEqual(mockUnidadeMedida.descricao)
      expect(unidadeMedida.createdAt).toEqual(mockUnidadeMedida.createdAt)
    })
  })
  describe('findUnique()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.unidadeMedida.findUnique.mockImplementationOnce(throwError)
      const entity = mockUnidadeMedidaEntity()
      const promise = sut.findByCodigo(entity.codigo)
      await expect(promise).rejects.toThrow()
    })
    test('Should returns null if entity not found', async () => {
      prismaMock.unidadeMedida.findUnique.mockResolvedValue(null)
      const output = await sut.findByCodigo(fakeCodigo)
      expect(output).toBeNull()
    })
    test('Should finds a entity by id', async () => {
      const entity = new UnidadeMedidaEntity(mockUnidadeMedidaProps({ codigo: fakeCodigo }))
      prismaMock.unidadeMedida.findUnique.mockResolvedValue(
        { ...entity.toJSON(), deletedAt: null, codigo: fakeCodigo }
      )
      const output = await sut.findByCodigo(fakeCodigo)
      expect(output).toBeTruthy()
      expect(output?.toJSON()).toStrictEqual(entity.toJSON())
    })
  })
  describe('update()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.unidadeMedida.update.mockImplementationOnce(throwError)
      const entity = new UnidadeMedidaEntity(mockUnidadeMedidaProps({ codigo: fakeCodigo }))
      const promise = sut.update(entity, fakeCodigo)
      await expect(promise).rejects.toThrow()
    })
    test('Should update a entity', async () => {
      const mockEntity = mockUnidadeMedidaEntity()
      prismaMock.unidadeMedida.update.mockResolvedValue({ ...mockEntity.toJSON(), codigo: fakeCodigo })
      await sut.update(mockEntity, fakeCodigo)
    })
  })
  describe('search()', () => {
    test('Should throw if prisma transaction throw', async () => {
      prismaMock.$transaction.mockImplementationOnce(throwError)
      const searchParams = new UnidadeMedidaSearchParams({ page: 1 })
      const promise = sut.search(searchParams)
      await expect(promise).rejects.toThrow()
    })
    test('Should return a UnidadeMedidaSearchResult on success', async () => {
      const searchParams = new UnidadeMedidaSearchParams({ page: 1, perPage: 10 })
      const mockEntity = mockUnidadeMedidaEntity()
      const prismaModel = { ...mockEntity.toJSON(), deletedAt: null }

      prismaMock.unidadeMedida.count.mockResolvedValueOnce(1)
      prismaMock.unidadeMedida.findMany.mockResolvedValueOnce([prismaModel])

      const result = await sut.search(searchParams)

      expect(result).toBeTruthy()
      expect(result.items).toHaveLength(1)
      expect(result.total).toBe(1)
      expect(result.currentPage).toBe(searchParams.page)
      expect(result.perPage).toBe(searchParams.perPage)
      expect(result.sort).toBe(searchParams.sort)
      expect(result.sortDir).toBe(searchParams.sortDir)

      const item = result.items[0]
      expect(item).toBeInstanceOf(UnidadeMedidaEntity)
      expect(item.descricao).toBe(mockEntity.descricao)
    })
  })
})
