import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { type GetCompraRepository } from '../protocols/compra/get-compra-repository'
import { mockCompraProps } from '@/domain/mocks'

export const mockCreateCompraRepository = (): CreateCompraRepository => {
  class CreateCompraRepositoryStub implements CreateCompraRepository {
    async create (data: CompraEntity): Promise<CompraEntity> {
      return await Promise.resolve(data)
    }
  }
  return new CreateCompraRepositoryStub()
}
export const mockGetCompraRespository = (): GetCompraRepository => {
  class GetCompraRepositoryStub implements GetCompraRepository {
    async findById (id: number): Promise<CompraEntity | null> {
      return await Promise.resolve(new CompraEntity(mockCompraProps({ id })))
    }
  }
  return new GetCompraRepositoryStub()
}
