import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'

export const mockCreateCompraRepository = (): CreateCompraRepository => {
  class CreateCompraRepositoryStub implements CreateCompraRepository {
    async create (data: CompraEntity): Promise<CompraEntity> {
      return await Promise.resolve(data)
    }
  }
  return new CreateCompraRepositoryStub()
}
