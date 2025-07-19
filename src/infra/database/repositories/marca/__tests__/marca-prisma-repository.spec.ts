import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import { MarcaPrismaRepository } from '@/infra/database/repositories/marca/marca-prisma-repository'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockMarcaEntity, mockMarcaProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { MarcaSearchParams } from '@/application/shared/search/marca/marca-search-params'

const createMarcaMock = (): CreateMarcaRepositoryDto => ({
  descricao: faker.person.firstName(),
  active: true,
  createdAt: new Date(),
  deletedAt: new Date(),
  updatedAt: new Date()
})
describe('MarcaPrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: MarcaPrismaRepository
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
    sut = new MarcaPrismaRepository(unitOfWorkMock, prismaService as any)
  })
  describe('create()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.marca.create.mockImplementationOnce(throwError)
      const promise = sut.create(mockMarcaEntity())
      await expect(promise).rejects.toThrow()
    })
    test('Should return a MarcaEntity on success', async () => {
      const mockMarca = createMarcaMock()
      prismaMock.marca.create.mockResolvedValueOnce(mockMarca as any)
      const marca = await sut.create(mockMarca)
      expect(marca).toBeTruthy()
      expect(marca.descricao).toEqual(mockMarca.descricao)
      expect(marca.createdAt).toEqual(mockMarca.createdAt)
    })
  })
  describe('findUnique()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.marca.findUnique.mockImplementationOnce(throwError)
      const entity = mockMarcaEntity()
      const promise = sut.findById(Number(entity.id))
      await expect(promise).rejects.toThrow()
    })
    test('Should returns null if entity not found', async () => {
      prismaMock.marca.findUnique.mockResolvedValue(null)
      const output = await sut.findById(fakeId)
      expect(output).toBeNull()
    })
    test('Should finds a entity by id', async () => {
      const entity = new MarcaEntity(mockMarcaProps({ id: fakeId }))
      prismaMock.marca.findUnique.mockResolvedValue(
        { ...entity.toJSON(), deletedAt: null, id: fakeId }
      )
      const output = await sut.findById(fakeId)
      expect(output).toBeTruthy()
      expect(output?.toJSON()).toStrictEqual(entity.toJSON())
    })
  })
  describe('update()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.marca.update.mockImplementationOnce(throwError)
      const entity = new MarcaEntity(mockMarcaProps({ id: fakeId }))
      const promise = sut.update(entity, fakeId)
      await expect(promise).rejects.toThrow()
    })
    test('Should update a entity', async () => {
      const mockEntity = mockMarcaEntity()
      prismaMock.marca.update.mockResolvedValue({ ...mockEntity.toJSON(), id: fakeId })
      await sut.update(mockEntity, fakeId)
    })
  })
  describe('search()', () => {
    test('Should throw if prisma transaction throw', async () => {
      prismaMock.$transaction.mockImplementationOnce(throwError)
      const searchParams = new MarcaSearchParams({ page: 1 })
      const promise = sut.search(searchParams)
      await expect(promise).rejects.toThrow()
    })
    test('Should return a MarcaSearchResult on success', async () => {
      const searchParams = new MarcaSearchParams({ page: 1, perPage: 10 })
      const mockEntity = mockMarcaEntity()
      const prismaModel = { ...mockEntity.toJSON(), deletedAt: null }

      prismaMock.marca.count.mockResolvedValueOnce(1)
      prismaMock.marca.findMany.mockResolvedValueOnce([{ ...prismaModel, id: Number(prismaModel.id) }])

      const result = await sut.search(searchParams)

      expect(result).toBeTruthy()
      expect(result.items).toHaveLength(1)
      expect(result.total).toBe(1)
      expect(result.currentPage).toBe(searchParams.page)
      expect(result.perPage).toBe(searchParams.perPage)
      expect(result.sort).toBe(searchParams.sort)
      expect(result.sortDir).toBe(searchParams.sortDir)

      const item = result.items[0]
      expect(item).toBeInstanceOf(MarcaEntity)
      expect(item.descricao).toBe(mockEntity.descricao)
    })
  })
})
