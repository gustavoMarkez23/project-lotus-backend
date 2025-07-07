import { faker } from '@faker-js/faker'
import { NaturezaOperacaoEntity, type NaturezaOperacaoProps } from '@/domain/entities/module-common/natureza-operacao.entity'
import { type InputCreateNaturezaOperacaoDto, type InputUpdateNaturezaOperacaoDto, type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type ActivateNaturezaOperacao, type CreateNaturezaOperacao, type DeactivateNaturezaOperacao, type GetNaturezaOperacao, type UpdateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao'
import { type OutputPaginationNaturezaOperacao, type SearchNaturezaOperacao } from '../protocols/module-common/natureza-operacao/search-natureza-operacao'
import { type InputSearch } from '../dtos/module-common/shared-dtos'

export const mockNaturezaOperacaoProps = (props: Partial<NaturezaOperacaoProps>): NaturezaOperacaoProps => ({
  id: props.id ?? null,
  descricao: props.descricao ?? faker.person.firstName(),
  cfop: props.cfop ?? faker.string.alpha({ length: { min: 4, max: 4 } }),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockNaturezaOperacaoEntity = (): NaturezaOperacaoEntity => new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({}))

export const mockOutputNaturezaOperacao = (): OutputNaturezaOperacao => ({
  id: faker.number.int(),
  descricao: faker.person.firstName(),
  cfop: faker.string.alpha({ length: { min: 4, max: 4 } }),
  active: true,
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null
})

export const mockOutputPaginationNaturezaOperacao = (): OutputPaginationNaturezaOperacao => ({
  currentPage: 1,
  items: [mockOutputNaturezaOperacao()],
  lastPage: 1,
  perPage: 1,
  total: 1
})

export const mockCreateNaturezaOperacaoUsecase = (): CreateNaturezaOperacao => {
  class CreateNaturezaOperacaoUsecaseStub implements CreateNaturezaOperacao {
    async execute (input: InputCreateNaturezaOperacaoDto): Promise<OutputNaturezaOperacao> {
      return mockOutputNaturezaOperacao()
    }
  }
  return new CreateNaturezaOperacaoUsecaseStub()
}
export const mockgetNaturezaOperacaoUsecase = (): GetNaturezaOperacao => {
  class GetNaturezaOperacaoUsecaseStub implements GetNaturezaOperacao {
    async execute (input: number): Promise<OutputNaturezaOperacao> {
      return await Promise.resolve(mockOutputNaturezaOperacao())
    }
  }
  return new GetNaturezaOperacaoUsecaseStub()
}
export const mockUpdateNaturezaOperacaoUsecase = (): UpdateNaturezaOperacao => {
  class UpdateNaturezaOperacaoUsecaseStub implements UpdateNaturezaOperacao {
    async execute (input: InputUpdateNaturezaOperacaoDto): Promise<OutputNaturezaOperacao> {
      return await Promise.resolve(mockOutputNaturezaOperacao())
    }
  }
  return new UpdateNaturezaOperacaoUsecaseStub()
}
export const mockDeactivateNaturezaOperacaoUsecase = (): DeactivateNaturezaOperacao => {
  class DeactivateNaturezaOperacaoUsecaseStub implements DeactivateNaturezaOperacao {
    async execute (input: number): Promise<OutputNaturezaOperacao> {
      return await Promise.resolve(mockOutputNaturezaOperacao())
    }
  }
  return new DeactivateNaturezaOperacaoUsecaseStub()
}
export const mockActivateNaturezaOperacaoUsecase = (): ActivateNaturezaOperacao => {
  class ActivateNaturezaOperacaoUsecaseStub implements ActivateNaturezaOperacao {
    async execute (input: number): Promise<OutputNaturezaOperacao> {
      return await Promise.resolve(mockOutputNaturezaOperacao())
    }
  }
  return new ActivateNaturezaOperacaoUsecaseStub()
}
export const mockSearchNaturezaOperacaoUsecase = (): SearchNaturezaOperacao => {
  class SearchNaturezaOperacaoUsecaseStub implements SearchNaturezaOperacao {
    async execute (input: InputSearch): Promise<OutputPaginationNaturezaOperacao> {
      return await Promise.resolve(mockOutputPaginationNaturezaOperacao())
    }
  }
  return new SearchNaturezaOperacaoUsecaseStub()
}
