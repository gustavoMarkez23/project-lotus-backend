import { mockUnidadeMedidaProps } from '@/domain/mocks'
import { UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type CreateUnidadeMedidaRepositoryDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type CreateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/create-unidade-medida-repository'
import { type GetUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/get-unidade-medida-repository'
import { type UpdateUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/update-unidade-medida-repository'
import { type SearchUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/search-unidade-medida-repository'
import { type UnidadeMedidaSearchParams } from '@/application/shared/search/unidade-medida/unidade-medida-search-params'
import { UnidadeMedidaSearchResult } from '@/application/shared/search/unidade-medida/unidade-medida-search-result'

export const mockCreateUnidadeMedidaRepository = (): CreateUnidadeMedidaRepository => {
  class CreateUnidadeMedidaRepositoryStub implements CreateUnidadeMedidaRepository {
    async create (data: CreateUnidadeMedidaRepositoryDto): Promise<UnidadeMedidaEntity> {
      return await Promise.resolve(new UnidadeMedidaEntity({ ...data }))
    }
  }
  return new CreateUnidadeMedidaRepositoryStub()
}
export const mockGetUnidadeMedidaRepository = (): GetUnidadeMedidaRepository => {
  class GetUnidadeMedidaRepositoryStub implements GetUnidadeMedidaRepository {
    async findByCodigo (codigo: string): Promise<UnidadeMedidaEntity | null> {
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
