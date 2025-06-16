import { throwError } from '@/domain/errors/mock-shared'
import { prismaMock } from '@/infra/helpers/prisma-helper-mock'
import { UnidadeMedidaPrismaRepository } from '@/infra/database/repositories/unidade-medida/unidade-medida-prisma-repository'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { Test } from '@nestjs/testing'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { mockUnidadeMedidaEntity } from '@/domain/mocks'
import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { faker } from '@faker-js/faker'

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
    sut = new UnidadeMedidaPrismaRepository(prismaService as any)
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
})
