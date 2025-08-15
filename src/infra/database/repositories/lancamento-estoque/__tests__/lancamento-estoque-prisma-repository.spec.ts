import { faker } from '@faker-js/faker'
import prismaHelper from '@/infra/helpers/prisma-helper'
import { LancamentoEstoquePrismaRepository } from '@/infra/database/repositories/lancamento-estoque/lancamento-estoque-prisma-repository'
import { LancamentoEstoqueEntity } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { Test } from '@nestjs/testing'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { prismaMock, unitOfWorkMock } from '@/infra/helpers/prisma-helper-mock'
import { DatabaseModule } from '@/presentation/modules/module-common/database.module'
import { mockLancamentoEstoqueProps } from '@/domain/mocks'
import { throwError } from '@/domain/errors/mock-shared'
import { Decimal } from '@prisma/client/runtime/library'

describe('LancamentoEstoquePrismaRepository', () => {
  const prismaService = prismaHelper
  let sut: LancamentoEstoquePrismaRepository
  let fakeEntity: LancamentoEstoqueEntity

  beforeAll(async () => {
    await Test.createTestingModule({
      imports: [DatabaseModule.forTest(prismaService)]
    })
      .overrideProvider(PrismaService)
      .useValue(prismaMock)
      .compile()
  })

  beforeEach(() => {
    fakeEntity = new LancamentoEstoqueEntity(mockLancamentoEstoqueProps({
      idLocalEstoque: faker.number.int(),
      idProduto: faker.number.int(),
      quantidade: faker.number.float({ min: 1, max: 100 })
    }))
    sut = new LancamentoEstoquePrismaRepository(unitOfWorkMock, prismaService as any)
  })

  describe('create()', () => {
    test('Should throw if prisma throws', async () => {
      prismaMock.lancamentoEstoque.create.mockImplementationOnce(throwError)
      const promise = sut.create(fakeEntity)
      await expect(promise).rejects.toThrow()
    })

    test('Should return a LancamentoEstoqueEntity on success', async () => {
      prismaMock.lancamentoEstoque.create.mockResolvedValueOnce({
        ...fakeEntity.toJSON(),
        id: faker.number.int(),
        quantidade: Decimal(fakeEntity.quantidade)
      })
      const result = await sut.create(fakeEntity)
      expect(result).toBeInstanceOf(LancamentoEstoqueEntity)
      expect(result.idProduto).toBe(fakeEntity.idProduto)
      expect(result.idLocalEstoque).toBe(fakeEntity.idLocalEstoque)
      expect(result.quantidade).toBe(fakeEntity.quantidade)
      expect(result.tipo).toBe(fakeEntity.tipo)
    })
  })
})
