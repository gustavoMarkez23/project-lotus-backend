import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockGrupoEntity, mockGrupoProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { GrupoPrismaRepository } from '@/infra/database/repositories/grupo/grupo-prisma-repository'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'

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
    sut = new GrupoPrismaRepository(prismaService as any)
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
})
