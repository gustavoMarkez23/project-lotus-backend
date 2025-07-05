import { type SearchMarcaRepository } from '@/application/protocols/marca'
import { MarcaSearchParams } from '@/application/shared/search/marca/marca-search-params'
import { type MarcaSearchResult } from '@/application/shared/search/marca/marca-search-result'
import { PaginationOutputMapper } from '@/application/shared/search/search-result'
import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { MarcaOutputMapper } from '@/domain/dtos/module-estoque/marca-dtos'
import { type OutputPaginationMarca, type SearchMarca } from '@/domain/protocols/module-estoque/marca'

export class SearchMarcaUsecase implements SearchMarca {
  constructor (private readonly repository: SearchMarcaRepository) {}
  async execute (input: InputSearch): Promise<OutputPaginationMarca> {
    const params = new MarcaSearchParams(input)
    const searchResult = await this.repository.search(params)
    return this.toOutput(searchResult)
  }

  private toOutput (searchResult: MarcaSearchResult): OutputPaginationMarca {
    const itens = searchResult.items.map(o => MarcaOutputMapper(o))
    return PaginationOutputMapper(itens, searchResult)
  }
}
