import { type SearchGrupoRepository } from '@/application/protocols/grupo'
import { GrupoSearchParams } from '@/application/shared/search/grupo/grupo-search-params'
import { type GrupoSearchResult } from '@/application/shared/search/grupo/grupo-search-result'
import { PaginationOutputMapper } from '@/application/shared/search/search-result'
import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { GrupoOutputMapper } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type OutputPaginationGrupo, type SearchGrupo } from '@/domain/protocols/module-estoque/grupo'

export class SearchGrupoUsecase implements SearchGrupo {
  constructor (private readonly repository: SearchGrupoRepository) {}
  async execute (input: InputSearch): Promise<OutputPaginationGrupo> {
    const params = new GrupoSearchParams(input)
    const searchResult = await this.repository.search(params)
    return this.toOutput(searchResult)
  }

  private toOutput (searchResult: GrupoSearchResult): OutputPaginationGrupo {
    const itens = searchResult.items.map(o => GrupoOutputMapper(o))
    return PaginationOutputMapper(itens, searchResult)
  }
}
