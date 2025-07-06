import { faker } from '@faker-js/faker'
import { mockGrupoProps } from '@/domain/mocks'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type CreateGrupoRepository, type GetGrupoRepository, type SearchGrupoRepository, type UpdateGrupoRepository } from '@/application/protocols/grupo'
import { type GrupoSearchParams } from '@/application/shared/search/grupo/grupo-search-params'
import { GrupoSearchResult } from '@/application/shared/search/grupo/grupo-search-result'
import { type CreateGrupoRepositoryDto } from '@/domain/dtos/module-estoque/grupo-dtos'

export const mockCreateGrupoRepository = (): CreateGrupoRepository => {
  class CreateGrupoRepositoryStub implements CreateGrupoRepository {
    async create (data: CreateGrupoRepositoryDto): Promise<GrupoEntity> {
      return await Promise.resolve(new GrupoEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateGrupoRepositoryStub()
}
export const mockGetGrupoRepository = (): GetGrupoRepository => {
  class GetGrupoRepositoryStub implements GetGrupoRepository {
    async findById (id: number): Promise<GrupoEntity> {
      return await Promise.resolve(new GrupoEntity(mockGrupoProps({ id })))
    }
  }
  return new GetGrupoRepositoryStub()
}
export const mockUpdateGrupoRepository = (): UpdateGrupoRepository => {
  class UpdateGrupoRepositoryStub implements UpdateGrupoRepository {
    async update (data: GrupoEntity, id: number): Promise<void> {}
  }
  return new UpdateGrupoRepositoryStub()
}
export const mockSearchGrupoRepository = (items: GrupoEntity[] = []): SearchGrupoRepository => {
  class SearchGrupoRepositoryStub implements SearchGrupoRepository {
    sortableFields: string[] = ['descricao', 'createdAt']
    filtableFields: string[] = ['descricao', 'ativo']
    async search (props: GrupoSearchParams): Promise<GrupoSearchResult> {
      const { page, perPage, sort, sortDir } = props
      return await Promise.resolve(new GrupoSearchResult({
        items,
        total: items.length,
        currentPage: page,
        perPage,
        sort,
        sortDir
      }))
    }
  }
  return new SearchGrupoRepositoryStub()
}
