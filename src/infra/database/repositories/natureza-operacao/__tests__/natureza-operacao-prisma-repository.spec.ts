import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { faker } from '@faker-js/faker'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { NaturezaOperacaoPrismaRepository } from '@/infra/database/repositories/natureza-operacao/natureza-operacao-prisma-repository'
import { type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { mockNaturezaOperacaoEntity, mockNaturezaOperacaoProps } from '@/domain/mocks'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { NaturezaOperacaoSearchParams } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-params'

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
    sut = new NaturezaOperacaoPrismaRepository(unitOfWorkMock, prismaService as any)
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
  describe('findUnique()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.naturezaOperacao.findUnique.mockImplementationOnce(throwError)
      const entity = mockNaturezaOperacaoEntity()
      const promise = sut.findById(Number(entity.id))
      await expect(promise).rejects.toThrow()
    })
    test('Should returns null if entity not found', async () => {
      prismaMock.naturezaOperacao.findUnique.mockResolvedValue(null)
      const output = await sut.findById(fakeId)
      expect(output).toBeNull()
    })
    test('Should finds a entity by id', async () => {
      const entity = new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ id: fakeId }))
      prismaMock.naturezaOperacao.findUnique.mockResolvedValue(
        { ...entity.toJSON(), deletedAt: null, id: fakeId }
      )
      const output = await sut.findById(fakeId)
      expect(output).toBeTruthy()
      expect(output?.toJSON()).toStrictEqual(entity.toJSON())
    })
  })
  describe('update()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.naturezaOperacao.update.mockImplementationOnce(throwError)
      const entity = new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ id: fakeId }))
      const promise = sut.update(entity, fakeId)
      await expect(promise).rejects.toThrow()
    })
    test('Should update a entity', async () => {
      const mockEntity = mockNaturezaOperacaoEntity()
      prismaMock.naturezaOperacao.update.mockResolvedValue({ ...mockEntity.toJSON(), id: fakeId })
      await sut.update(mockEntity, fakeId)
    })
  })
  describe('search()', () => {
    test('Should throw if prisma transaction throw', async () => {
      prismaMock.$transaction.mockImplementationOnce(throwError)
      const searchParams = new NaturezaOperacaoSearchParams({ page: 1 })
      const promise = sut.search(searchParams)
      await expect(promise).rejects.toThrow()
    })
    test('Should return a NaturezaOperacaoSearchResult on success', async () => {
      const searchParams = new NaturezaOperacaoSearchParams({ page: 1, perPage: 10 })
      const mockEntity = mockNaturezaOperacaoEntity()
      const prismaModel = { ...mockEntity.toJSON(), deletedAt: null }

      prismaMock.naturezaOperacao.count.mockResolvedValueOnce(1)
      prismaMock.naturezaOperacao.findMany.mockResolvedValueOnce([{ ...prismaModel, id: Number(prismaModel.id) }])

      const result = await sut.search(searchParams)

      expect(result).toBeTruthy()
      expect(result.items).toHaveLength(1)
      expect(result.total).toBe(1)
      expect(result.currentPage).toBe(searchParams.page)
      expect(result.perPage).toBe(searchParams.perPage)
      expect(result.sort).toBe(searchParams.sort)
      expect(result.sortDir).toBe(searchParams.sortDir)

      const item = result.items[0]
      expect(item).toBeInstanceOf(NaturezaOperacaoEntity)
      expect(item.descricao).toBe(mockEntity.descricao)
    })
  })
})
