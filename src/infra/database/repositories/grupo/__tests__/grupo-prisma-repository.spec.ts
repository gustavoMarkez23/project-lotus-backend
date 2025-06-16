import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock } from '@/infra/helpers/prisma-helper-mock'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockGrupoEntity } from '@/domain/mocks'
import { faker } from '@faker-js/faker'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { GrupoPrismaRepository } from '@/infra/database/repositories/grupo/grupo-prisma-repository'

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
  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })
  beforeEach(() => {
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
})
