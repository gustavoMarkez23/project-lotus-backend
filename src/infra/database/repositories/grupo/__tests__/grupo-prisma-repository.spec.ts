import { faker } from '@faker-js/faker'
import { Test } from '@nestjs/testing'
import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockGrupoEntity, mockGrupoProps } from '@/domain/mocks'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { GrupoPrismaRepository } from '@/infra/database/repositories/grupo/grupo-prisma-repository'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { GrupoSearchParams } from '@/application/shared/search/grupo/grupo-search-params'

const createGrupoMock = (): CreateGrupoRepositoryDto => ({
  descricao: faker.person.firstName(),
  active: true,
  createdAt: new Date(),
  deletedAt: new Date(),
  updatedAt: new Date()
})
describe('GrupoPrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: GrupoPrismaRepository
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
    sut = new GrupoPrismaRepository(unitOfWorkMock, prismaService as any)
  })
  describe('create()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.grupo.create.mockImplementationOnce(throwError)
      const promise = sut.create(mockGrupoEntity())
      await expect(promise).rejects.toThrow()
    })
    test('Should return a GrupoEntity on success', async () => {
      const mockGrupo = createGrupoMock()
      prismaMock.grupo.create.mockResolvedValueOnce(mockGrupo as any)
      const grupo = await sut.create(mockGrupo)
      expect(grupo).toBeTruthy()
      expect(grupo.descricao).toEqual(mockGrupo.descricao)
      expect(grupo.createdAt).toEqual(mockGrupo.createdAt)
    })
  })
  describe('findUnique()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.grupo.findUnique.mockImplementationOnce(throwError)
      const entity = mockGrupoEntity()
      const promise = sut.findById(Number(entity.id))
      await expect(promise).rejects.toThrow()
    })
    test('Should returns null if entity not found', async () => {
      prismaMock.grupo.findUnique.mockResolvedValue(null)
      const output = await sut.findById(fakeId)
      expect(output).toBeNull()
    })
    test('Should finds a entity by id', async () => {
      const entity = new GrupoEntity(mockGrupoProps({ id: fakeId }))
      prismaMock.grupo.findUnique.mockResolvedValue(
        { ...entity.toJSON(), deletedAt: null, id: fakeId }
      )
      const output = await sut.findById(fakeId)
      expect(output).toBeTruthy()
      expect(output?.toJSON()).toStrictEqual(entity.toJSON())
    })
  })
  describe('update()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.grupo.update.mockImplementationOnce(throwError)
      const entity = new GrupoEntity(mockGrupoProps({ id: fakeId }))
      const promise = sut.update(entity, fakeId)
      await expect(promise).rejects.toThrow()
    })
    test('Should update a entity', async () => {
      const mockEntity = mockGrupoEntity()
      prismaMock.grupo.update.mockResolvedValue({ ...mockEntity.toJSON(), id: fakeId })
      await sut.update(mockEntity, fakeId)
    })
  })
  describe('search()', () => {
    test('Should throw if prisma transaction throw', async () => {
      prismaMock.$transaction.mockImplementationOnce(throwError)
      const searchParams = new GrupoSearchParams({ page: 1 })
      const promise = sut.search(searchParams)
      await expect(promise).rejects.toThrow()
    })
    test('Should return a GrupoSearchResult on success', async () => {
      const searchParams = new GrupoSearchParams({ page: 1, perPage: 10 })
      const mockEntity = mockGrupoEntity()
      const prismaModel = { ...mockEntity.toJSON(), deletedAt: null }

      prismaMock.grupo.count.mockResolvedValueOnce(1)
      prismaMock.grupo.findMany.mockResolvedValueOnce([{ ...prismaModel, id: Number(prismaModel.id) }])

      const result = await sut.search(searchParams)

      expect(result).toBeTruthy()
      expect(result.items).toHaveLength(1)
      expect(result.total).toBe(1)
      expect(result.currentPage).toBe(searchParams.page)
      expect(result.perPage).toBe(searchParams.perPage)
      expect(result.sort).toBe(searchParams.sort)
      expect(result.sortDir).toBe(searchParams.sortDir)

      const item = result.items[0]
      expect(item).toBeInstanceOf(GrupoEntity)
      expect(item.descricao).toBe(mockEntity.descricao)
    })
  })
})
