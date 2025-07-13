import { faker } from '@faker-js/faker'
import { mockProdutoProps } from '@/domain/mocks'
import { type CreateProdutoRepositoryDto } from '@/domain/dtos/module-common/produto-dtos'
import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type UpdateProdutoRepository, type CreateProdutoRepository, type GetManyProdutoRepository, type GetProdutoRepository, type SearchProdutoRepository } from '@/application/protocols/produto'
import { ProdutoSearchResult } from '@/application/shared/search/produto/produto-search-result'
import { type ProdutoSearchParams } from '@/application/shared/search/produto/produto-search-params'

export const mockCreateProdutoRepository = (): CreateProdutoRepository => {
  class CreateProdutoRepositoryStub implements CreateProdutoRepository {
    async create (data: CreateProdutoRepositoryDto): Promise<ProdutoEntity> {
      return await Promise.resolve(new ProdutoEntity({ ...data, id: faker.number.int() }))
    }
  }
  return new CreateProdutoRepositoryStub()
}

export const mockGetManyProdutoRepository = (): GetManyProdutoRepository => {
  class GetManyProdutoRepositoryStub implements GetManyProdutoRepository {
    async findManyById (ids: number[]): Promise<ProdutoEntity[]> {
      return ids.map(id => new ProdutoEntity(mockProdutoProps({ id })))
    }
  }
  return new GetManyProdutoRepositoryStub()
}

export const mockGetProdutoRepository = (): GetProdutoRepository => {
  class GetProdutoRepositoryStub implements GetProdutoRepository {
    async findById (id: number): Promise<ProdutoEntity | null> {
      return await Promise.resolve(new ProdutoEntity(mockProdutoProps({ id })))
    }
  }
  return new GetProdutoRepositoryStub()
}

export const mockUpdateProdutoRepository = (): UpdateProdutoRepository => {
  class UpdateProdutoRepositoryStub implements UpdateProdutoRepository {
    async update (data: ProdutoEntity, id: number): Promise<void> {}
  }
  return new UpdateProdutoRepositoryStub()
}

export const mockSearchProdutoRepository = (items: ProdutoEntity[] = []): SearchProdutoRepository => {
  class SearchProdutoRepositoryStub implements SearchProdutoRepository {
    sortableFields: string[] = ['descricao', 'createdAt']
    filterableFields: string[] = ['descricao', 'ativo', 'codigoBarra', 'marca', 'grupo']
    joinableFields: string[] = ['grupo', 'marca']
    async search (props: ProdutoSearchParams): Promise<ProdutoSearchResult> {
      const { page, perPage, sort, sortDir } = props
      return await Promise.resolve(new ProdutoSearchResult({
        items,
        total: items.length,
        currentPage: page,
        perPage,
        sort,
        sortDir
      }))
    }
  }
  return new SearchProdutoRepositoryStub()
}
