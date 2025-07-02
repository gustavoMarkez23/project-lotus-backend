import { LancamentoEstoqueEntity } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { type CreateLancamentoEstoqueRepository } from '@/application/protocols/lancamento-estoque/create-lancamento-estoque-repository'
import { faker } from '@faker-js/faker'

export const mockCreateLancamentoEstoqueRepository = (): CreateLancamentoEstoqueRepository => {
  class CreateLancamentoEstoqueRepositoryStub implements CreateLancamentoEstoqueRepository {
    async create (data: LancamentoEstoqueEntity): Promise<LancamentoEstoqueEntity> {
      return await Promise.resolve(new LancamentoEstoqueEntity({ ...data.toJSON(), id: faker.number.int() }))
    }
  }
  return new CreateLancamentoEstoqueRepositoryStub()
}
