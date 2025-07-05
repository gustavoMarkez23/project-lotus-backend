import { faker } from '@faker-js/faker'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type CreateMarcaRepositoryDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { mockMarcaProps } from '@/domain/mocks'
import { type CreateMarcaRepository, type GetMarcaRepository, type SearchMarcaRepository, type UpdateMarcaRepository } from '@/application/protocols/marca'
import { type MarcaSearchParams } from '@/application/shared/search/marca/marca-search-params'
import { MarcaSearchResult } from '@/application/shared/search/marca/marca-search-result'

export const mockCreateMarcaRepository = (): CreateMarcaRepository => {
  class CreateMarcaRepositoryStub implements CreateMarcaRepository {
    async create (data: CreateMarcaRepositoryDto): Promise<MarcaEntity> {
      return await Promise.resolve(new MarcaEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateMarcaRepositoryStub()
}
export const mockGetMarcaRepository = (): GetMarcaRepository => {
  class GetMarcaRepositoryStub implements GetMarcaRepository {
    async findById (id: number): Promise<MarcaEntity> {
      return await Promise.resolve(new MarcaEntity(mockMarcaProps({ id })))
    }
  }
  return new GetMarcaRepositoryStub()
}

export const mockUpdateMarcaRepository = (): UpdateMarcaRepository => {
  class UpdateMarcaRepositoryStub implements UpdateMarcaRepository {
    async update (data: MarcaEntity, id: number): Promise<void> {}
  }
  return new UpdateMarcaRepositoryStub()
}

export const mockSearchMarcaRepository = (items: MarcaEntity[] = []): SearchMarcaRepository => {
  class SearchMarcaRepositoryStub implements SearchMarcaRepository {
    sortableFields: string[] = ['descricao', 'createdAt']
    filtableFields: string[] = ['descricao', 'ativo']
    async search (props: MarcaSearchParams): Promise<MarcaSearchResult> {
      const { page, perPage, sort, sortDir } = props
      return await Promise.resolve(new MarcaSearchResult({
        items,
        total: items.length,
        currentPage: page,
        perPage,
        sort,
        sortDir
      }))
    }
  }
  return new SearchMarcaRepositoryStub()
}
