import { type SearchUnidadeMedidaRepository } from '@/application/protocols/unidade-medida/search-unidade-medida-repository'
import { PaginationOutputMapper } from '@/application/shared/search/search-result'
import { UnidadeMedidaSearchParams } from '@/application/shared/search/unidade-medida/unidade-medida-search-params'
import { type UnidadeMedidaSearchResult } from '@/application/shared/search/unidade-medida/unidade-medida-search-result'
import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { UnidadeMedidaOutputMapper } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type OutputPaginationUnidadeMedida, type SearchUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida'

export class SearchUnidadeMedidaUsecase implements SearchUnidadeMedida {
  constructor (private readonly repository: SearchUnidadeMedidaRepository) {}
  async execute (input: InputSearch): Promise<OutputPaginationUnidadeMedida> {
    const params = new UnidadeMedidaSearchParams(input)
    const searchResult = await this.repository.search(params)
    return this.toOutput(searchResult)
  }

  private toOutput (searchResult: UnidadeMedidaSearchResult): OutputPaginationUnidadeMedida {
    const itens = searchResult.items.map(o => UnidadeMedidaOutputMapper(o))
    return PaginationOutputMapper(itens, searchResult)
  }
}
