import { mockCompraProps } from '@/domain/mocks'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'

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
export const mockUpdateCompraRepository = (): UpdateCompraRepository => {
  class UpdateCompraRepositoryStub implements UpdateCompraRepository {
    async update (data: CompraEntity, id: number): Promise<CompraEntity> {
      return await Promise.resolve(data)
    }
  }
  return new UpdateCompraRepositoryStub()
}
