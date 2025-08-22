import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockLocalEstoqueEntity, mockLocalEstoqueProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { type CreateLocalEstoqueRepositoryDto } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { LocalEstoquePrismaRepository } from '@/infra/database/repositories/local-estoque/local-estoque-prisma-repository'
import { LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'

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
    sut = new LocalEstoquePrismaRepository(unitOfWorkMock, prismaService as any)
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
  describe('findUnique()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.localEstoque.findUnique.mockImplementationOnce(throwError)
      const entity = mockLocalEstoqueEntity()
      const promise = sut.findById(Number(entity.id))
      await expect(promise).rejects.toThrow()
    })
    test('Should returns null if entity not found', async () => {
      prismaMock.localEstoque.findUnique.mockResolvedValue(null)
      const output = await sut.findById(fakeId)
      expect(output).toBeNull()
    })
    test('Should finds a entity by id', async () => {
      const entity = new LocalEstoqueEntity(mockLocalEstoqueProps({ id: fakeId }))
      prismaMock.localEstoque.findUnique.mockResolvedValue(
        { ...entity.toJSON(), deletedAt: null, id: fakeId }
      )
      const output = await sut.findById(fakeId)
      expect(output).toBeTruthy()
      expect(output?.toJSON()).toStrictEqual(entity.toJSON())
    })
  })
  describe('update()', () => {
    test('Should throws if prisma throw', async () => {
      prismaMock.localEstoque.update.mockImplementationOnce(throwError)
      const entity = new LocalEstoqueEntity(mockLocalEstoqueProps({ id: fakeId }))
      const promise = sut.update(entity, fakeId)
      await expect(promise).rejects.toThrow()
    })
    test('Should update a entity', async () => {
      const mockEntity = mockLocalEstoqueEntity()
      prismaMock.localEstoque.update.mockResolvedValue({ ...mockEntity.toJSON(), id: fakeId })
      await sut.update(mockEntity, fakeId)
    })
  })
})
