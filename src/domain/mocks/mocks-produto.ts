import { faker } from '@faker-js/faker'
import { ProdutoEntity, type ProdutoProps } from '@/domain/entities/module-common/produto.entity'
import { type InputUpdateProdutoDto, type InputCreateProdutoDto, type OutputProduto } from '@/domain/dtos/module-common/produto-dtos'
import { type ActivateProduto, type DeactivateProduto, type GetProduto, type OutputPaginationProduto, type SearchProduto, type UpdateProduto, type CreateProduto } from '@/domain/protocols/module-common/produto'
import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'

export const mockProdutoProps = (props: Partial<ProdutoProps>): ProdutoProps => ({
  id: props.id ?? null,
  descricao: props.descricao ?? faker.commerce.productName(),
  valorVendaVista: props.valorVendaVista ?? parseFloat(faker.commerce.price({ min: 10, max: 100 })),
  valorVendaPrazo: props.valorVendaPrazo ?? parseFloat(faker.commerce.price({ min: 20, max: 200 })),
  codigoBarra: props.codigoBarra ?? faker.string.numeric(13),
  valorCusto: props.valorCusto ?? parseFloat(faker.commerce.price({ min: 5, max: 50 })),
  margemLucro: props.margemLucro ?? parseFloat(faker.finance.amount({ min: 5, max: 30, dec: 2 })),
  idGrupo: props.idGrupo ?? faker.number.int({ min: 1, max: 10 }),
  idMarca: props.idMarca ?? faker.number.int({ min: 1, max: 10 }),
  idUnidadeMedida: props.idUnidadeMedida ?? faker.string.alpha(2),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockProdutoEntity = (): ProdutoEntity => new ProdutoEntity(mockProdutoProps({}))

export const mockOutputProduto = (): OutputProduto => ({
  ...mockProdutoProps({}),
  id: faker.number.int(),
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null,
  active: true
})

export const mockOutputPaginationProduto = (): OutputPaginationProduto => ({
  currentPage: 1,
  items: [mockOutputProduto()],
  lastPage: 1,
  perPage: 1,
  total: 1
})

export const mockCreateProdutoUsecase = (): CreateProduto => {
  class CreateProdutoUsecaseStub implements CreateProduto {
    async execute (input: InputCreateProdutoDto): Promise<OutputProduto> {
      return mockOutputProduto()
    }
  }
  return new CreateProdutoUsecaseStub()
}

export const mockgetProdutoUsecase = (): GetProduto => {
  class GetProdutoUsecaseStub implements GetProduto {
    async execute (input: number): Promise<OutputProduto> {
      return await Promise.resolve(mockOutputProduto())
    }
  }
  return new GetProdutoUsecaseStub()
}
export const mockUpdateProdutoUsecase = (): UpdateProduto => {
  class UpdateProdutoUsecaseStub implements UpdateProduto {
    async execute (input: InputUpdateProdutoDto): Promise<OutputProduto> {
      return await Promise.resolve(mockOutputProduto())
    }
  }
  return new UpdateProdutoUsecaseStub()
}
export const mockDeactivateProdutoUsecase = (): DeactivateProduto => {
  class DeactivateProdutoUsecaseStub implements DeactivateProduto {
    async execute (input: number): Promise<OutputProduto> {
      return await Promise.resolve(mockOutputProduto())
    }
  }
  return new DeactivateProdutoUsecaseStub()
}
export const mockActivateProdutoUsecase = (): ActivateProduto => {
  class ActivateProdutoUsecaseStub implements ActivateProduto {
    async execute (input: number): Promise<OutputProduto> {
      return await Promise.resolve(mockOutputProduto())
    }
  }
  return new ActivateProdutoUsecaseStub()
}
export const mockSearchProdutoUsecase = (): SearchProduto => {
  class SearchProdutoUsecaseStub implements SearchProduto {
    async execute (input: InputSearch): Promise<OutputPaginationProduto> {
      return await Promise.resolve(mockOutputPaginationProduto())
    }
  }
  return new SearchProdutoUsecaseStub()
}
