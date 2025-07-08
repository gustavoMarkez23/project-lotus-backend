import { faker } from '@faker-js/faker'
import { UnidadeMedidaEntity, type UnidadeMedidaProps } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type InputUpdateUnidadeMedidaDto, type InputCreateUnidadeMedidaDto, type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type ActivateUnidadeMedida, type DeactivateUnidadeMedida, type GetUnidadeMedida, type OutputPaginationUnidadeMedida, type SearchUnidadeMedida, type UpdateUnidadeMedida, type CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida'
import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'

export const mockUnidadeMedidaProps = (props: Partial<UnidadeMedidaProps>): UnidadeMedidaProps => ({
  codigo: props.codigo ?? faker.string.alpha({ length: { min: 2, max: 2 } }),
  descricao: props.descricao ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockUnidadeMedidaEntity = (): UnidadeMedidaEntity => new UnidadeMedidaEntity(mockUnidadeMedidaProps({}))

export const mockOutputUnidadeMedida = (): OutputUnidadeMedida => ({
  codigo: faker.string.alpha({ length: { min: 2, max: 2 } }),
  descricao: faker.person.firstName(),
  active: true,
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null
})

export const mockOutputPaginationUnidadeMedida = (): OutputPaginationUnidadeMedida => ({
  currentPage: 1,
  items: [mockOutputUnidadeMedida()],
  lastPage: 1,
  perPage: 1,
  total: 1
})

export const mockCreateUnidadeMedidaUsecase = (): CreateUnidadeMedida => {
  class CreateUnidadeMedidaUsecaseStub implements CreateUnidadeMedida {
    async execute (input: InputCreateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
      return mockOutputUnidadeMedida()
    }
  }
  return new CreateUnidadeMedidaUsecaseStub()
}
export const mockgetUnidadeMedidaUsecase = (): GetUnidadeMedida => {
  class GetUnidadeMedidaUsecaseStub implements GetUnidadeMedida {
    async execute (input: string): Promise<OutputUnidadeMedida> {
      return await Promise.resolve(mockOutputUnidadeMedida())
    }
  }
  return new GetUnidadeMedidaUsecaseStub()
}
export const mockUpdateUnidadeMedidaUsecase = (): UpdateUnidadeMedida => {
  class UpdateUnidadeMedidaUsecaseStub implements UpdateUnidadeMedida {
    async execute (input: InputUpdateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
      return await Promise.resolve(mockOutputUnidadeMedida())
    }
  }
  return new UpdateUnidadeMedidaUsecaseStub()
}
export const mockDeactivateUnidadeMedidaUsecase = (): DeactivateUnidadeMedida => {
  class DeactivateUnidadeMedidaUsecaseStub implements DeactivateUnidadeMedida {
    async execute (input: string): Promise<OutputUnidadeMedida> {
      return await Promise.resolve(mockOutputUnidadeMedida())
    }
  }
  return new DeactivateUnidadeMedidaUsecaseStub()
}
export const mockActivateUnidadeMedidaUsecase = (): ActivateUnidadeMedida => {
  class ActivateUnidadeMedidaUsecaseStub implements ActivateUnidadeMedida {
    async execute (input: string): Promise<OutputUnidadeMedida> {
      return await Promise.resolve(mockOutputUnidadeMedida())
    }
  }
  return new ActivateUnidadeMedidaUsecaseStub()
}
export const mockSearchUnidadeMedidaUsecase = (): SearchUnidadeMedida => {
  class SearchUnidadeMedidaUsecaseStub implements SearchUnidadeMedida {
    async execute (input: InputSearch): Promise<OutputPaginationUnidadeMedida> {
      return await Promise.resolve(mockOutputPaginationUnidadeMedida())
    }
  }
  return new SearchUnidadeMedidaUsecaseStub()
}
