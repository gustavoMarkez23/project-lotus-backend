import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock } from '@/infra/helpers/prisma-helper-mock'
import { MarcaPrismaRepository } from '@/infra/database/repositories/marca/marca-prisma-repository'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockMarcaEntity, mockMarcaProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'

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
    sut = new MarcaPrismaRepository(prismaService as any)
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
})
