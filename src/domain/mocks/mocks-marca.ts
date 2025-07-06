import { faker } from '@faker-js/faker'
import { MarcaEntity, type MarcaProps } from '@/domain/entities/module-estoque/marca.entity'
import { type InputCreateMarcaDto, type InputUpdateMarcaDto, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type OutputPaginationMarca, type SearchMarca, type ActivateMarca, type CreateMarca, type DeactivateMarca, type GetMarca, type UpdateMarca } from '@/domain/protocols/module-estoque/marca'
import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'

export const mockMarcaProps = (props: Partial<MarcaProps>): MarcaProps => ({
  id: props.id ?? null,
  descricao: props.descricao ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockMarcaEntity = (): MarcaEntity => new MarcaEntity(mockMarcaProps({}))

export const mockOutputMarca = (): OutputMarca => ({
  id: faker.number.int(),
  descricao: faker.person.firstName(),
  active: true,
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null
})

export const mockOutputPaginationMarca = (): OutputPaginationMarca => ({
  currentPage: 1,
  items: [mockOutputMarca()],
  lastPage: 1,
  perPage: 1,
  total: 1
})

export const mockCreateMarcaUsecase = (): CreateMarca => {
  class CreateMarcaUsecaseStub implements CreateMarca {
    async execute (input: InputCreateMarcaDto): Promise<OutputMarca> {
      return mockOutputMarca()
    }
  }
  return new CreateMarcaUsecaseStub()
}
export const mockgetMarcaUsecase = (): GetMarca => {
  class GetMarcaUsecaseStub implements GetMarca {
    async execute (input: number): Promise<OutputMarca> {
      return await Promise.resolve(mockOutputMarca())
    }
  }
  return new GetMarcaUsecaseStub()
}
export const mockUpdateMarcaUsecase = (): UpdateMarca => {
  class UpdateMarcaUsecaseStub implements UpdateMarca {
    async execute (input: InputUpdateMarcaDto): Promise<OutputMarca> {
      return await Promise.resolve(mockOutputMarca())
    }
  }
  return new UpdateMarcaUsecaseStub()
}
export const mockDeactivateMarcaUsecase = (): DeactivateMarca => {
  class DeactivateMarcaUsecaseStub implements DeactivateMarca {
    async execute (input: number): Promise<OutputMarca> {
      return await Promise.resolve(mockOutputMarca())
    }
  }
  return new DeactivateMarcaUsecaseStub()
}
export const mockActivateMarcaUsecase = (): ActivateMarca => {
  class ActivateMarcaUsecaseStub implements ActivateMarca {
    async execute (input: number): Promise<OutputMarca> {
      return await Promise.resolve(mockOutputMarca())
    }
  }
  return new ActivateMarcaUsecaseStub()
}
export const mockSearchMarcaUsecase = (): SearchMarca => {
  class SearchMarcaUsecaseStub implements SearchMarca {
    async execute (input: InputSearch): Promise<OutputPaginationMarca> {
      return await Promise.resolve(mockOutputPaginationMarca())
    }
  }
  return new SearchMarcaUsecaseStub()
}
