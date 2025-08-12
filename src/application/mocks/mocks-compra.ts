import { faker } from '@faker-js/faker'
import { mockCompraProps } from '@/domain/mocks'
import { CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type AddNewItemsCompraRepository } from '@/application/protocols/compra/add-new-items-compra-repository'
import { type CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

export const mockCreateCompraRepository = (): CreateCompraRepository => {
  class CreateCompraRepositoryStub implements CreateCompraRepository {
    async create (data: CompraEntity): Promise<CompraEntity> {
      return await Promise.resolve(new CompraEntity({ ...data.toJSON(), id: faker.number.int() }))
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
    async update (data: CompraEntity, id: number): Promise<void> {}
  }
  return new UpdateCompraRepositoryStub()
}
export const mockAddNewItemsCompraRepository = (): AddNewItemsCompraRepository => {
  class AddNewItemsCompraRepositoryStub implements AddNewItemsCompraRepository {
    async addItems (compra: CompraEntity, items: CompraItemEntity[], id: number): Promise<void> {}
  }
  return new AddNewItemsCompraRepositoryStub()
}
