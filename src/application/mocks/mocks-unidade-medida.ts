import { mockUnidadeMedidaProps } from '@/domain/mocks'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { UnidadeMedidaSearchResult } from '@/application/shared/search/unidade-medida/unidade-medida-search-result'
import { type CreateUnidadeMedidaRepository, type GetUnidadeMedidaRepository, type SearchUnidadeMedidaRepository, type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida'
import { type UnidadeMedidaSearchParams } from '@/application/shared/search/unidade-medida/unidade-medida-search-params'
import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'

export const mockCreateUnidadeMedidaRepository = (): CreateUnidadeMedidaRepository => {
  class CreateUnidadeMedidaRepositoryStub implements CreateUnidadeMedidaRepository {
    async create (data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity> {
      return await Promise.resolve(new UnidadeMedidaEntity({ ...data }))
    }
  }
  return new CreateUnidadeMedidaRepositoryStub()
}
export const mockGetUnidadeMedidaRepository = (needNullReturn: boolean = false): GetUnidadeMedidaRepository => {
  class GetUnidadeMedidaRepositoryStub implements GetUnidadeMedidaRepository {
    async findByCodigo (codigo: string): Promise<UnidadeMedidaEntity | null> {
      if (needNullReturn) { return await Promise.resolve(null) }
      return await Promise.resolve(new UnidadeMedidaEntity(mockUnidadeMedidaProps({ codigo })))
    }
  }
  return new GetUnidadeMedidaRepositoryStub()
}

export const mockUpdateUnidadeMedidaRepository = (): UpdateUnidadeMedidaRepository => {
  class UpdateUnidadeMedidaRepositoryStub implements UpdateUnidadeMedidaRepository {
    async update (data: UnidadeMedidaEntity, codigo: string): Promise<void> { }
  }
  return new UpdateUnidadeMedidaRepositoryStub()
}

export const mockSearchUnidadeMedidaRepository = (items: UnidadeMedidaEntity[] = []): SearchUnidadeMedidaRepository => {
  class SearchUnidadeMedidaRepositoryStub implements SearchUnidadeMedidaRepository {
    sortableFields: string[] = ['id', 'descricao', 'createdAt']
    filterableFields: string[] = ['id', 'descricao', 'ativo']
    async search (props: UnidadeMedidaSearchParams): Promise<UnidadeMedidaSearchResult> {
      const { page, perPage, sort, sortDir } = props
      return await Promise.resolve(new UnidadeMedidaSearchResult({
        items,
        total: items.length,
        currentPage: page,
        perPage,
        sort,
        sortDir
      }))
    }
  }
  return new SearchUnidadeMedidaRepositoryStub()
}
