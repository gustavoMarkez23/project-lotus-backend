import { mockNaturezaOperacaoProps } from '@/domain/mocks'
import { type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/update-natureza-operacao-repository'
import { type SearchNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao'
import { NaturezaOperacaoSearchResult } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-result'
import { type NaturezaOperacaoSearchParams } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-params'

export const mockCreateNaturezaOperacaoRepository = (): CreateNaturezaOperacaoRepository => {
  class CreateNaturezaOperacaoRepositoryStub implements CreateNaturezaOperacaoRepository {
    async create (data: CreateNaturezaOperacaoRepositoryDto): Promise<NaturezaOperacaoEntity> {
      return await Promise.resolve(new NaturezaOperacaoEntity({ ...data }))
    }
  }
  return new CreateNaturezaOperacaoRepositoryStub()
}

export const mockGetNaturezaOperacaoRepository = (): GetNaturezaOperacaoRepository => {
  class GetNaturezaOperacaoRepositoryStub implements GetNaturezaOperacaoRepository {
    async findById (id: number): Promise<NaturezaOperacaoEntity | null> {
      return await Promise.resolve(new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ id })))
    }
  }
  return new GetNaturezaOperacaoRepositoryStub()
}

export const mockUpdateNaturezaOperacaoRepository = (): UpdateNaturezaOperacaoRepository => {
  class UpdateNaturezaOperacaoRepositoryStub implements UpdateNaturezaOperacaoRepository {
    async update (data: NaturezaOperacaoEntity, id: number): Promise<void> {}
  }
  return new UpdateNaturezaOperacaoRepositoryStub()
}

export const mockSearchNaturezaOperacaoRepository = (items: NaturezaOperacaoEntity[] = []): SearchNaturezaOperacaoRepository => {
  class SearchNaturezaOperacaoRepositoryStub implements SearchNaturezaOperacaoRepository {
    sortableFields: string[] = ['descricao', 'createdAt', 'cfop']
    filtableFields: string[] = ['descricao', 'ativo']
    async search (props: NaturezaOperacaoSearchParams): Promise<NaturezaOperacaoSearchResult> {
      const { page, perPage, sort, sortDir } = props
      return await Promise.resolve(new NaturezaOperacaoSearchResult({
        items,
        total: items.length,
        currentPage: page,
        perPage,
        sort,
        sortDir
      }))
    }
  }
  return new SearchNaturezaOperacaoRepositoryStub()
}
