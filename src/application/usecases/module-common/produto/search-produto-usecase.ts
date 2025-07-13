import { type SearchProdutoRepository } from '@/application/protocols/produto'
import { ProdutoSearchParams } from '@/application/shared/search/produto/produto-search-params'
import { type ProdutoSearchResult } from '@/application/shared/search/produto/produto-search-result'
import { PaginationOutputMapper } from '@/application/shared/search/search-result'
import { ProdutoOutputMapper } from '@/domain/dtos/module-common/produto-dtos'
import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { type OutputPaginationProduto, type SearchProduto } from '@/domain/protocols/module-common/produto/search-produto'

export class SearchProdutoUsecase implements SearchProduto {
  constructor (private readonly repository: SearchProdutoRepository) {}
  async execute (input: InputSearch): Promise<OutputPaginationProduto> {
    const params = new ProdutoSearchParams(input)
    const searchResult = await this.repository.search(params)
    return this.toOutput(searchResult)
  }

  private toOutput (searchResult: ProdutoSearchResult): OutputPaginationProduto {
    const itens = searchResult.items.map(o => ProdutoOutputMapper(o))
    return PaginationOutputMapper(itens, searchResult)
  }
}
