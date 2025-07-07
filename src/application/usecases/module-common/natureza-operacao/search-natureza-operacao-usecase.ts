import { type SearchNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao'
import { NaturezaOperacaoSearchParams } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-params'
import { type NaturezaOperacaoSearchResult } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-result'
import { PaginationOutputMapper } from '@/application/shared/search/search-result'
import { NaturezaOperacaoOutputMapper } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { type OutputPaginationNaturezaOperacao, type SearchNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/search-natureza-operacao'

export class SearchNaturezaOperacaoUsecase implements SearchNaturezaOperacao {
  constructor (private readonly repository: SearchNaturezaOperacaoRepository) {}
  async execute (input: InputSearch): Promise<OutputPaginationNaturezaOperacao> {
    const params = new NaturezaOperacaoSearchParams(input)
    const searchResult = await this.repository.search(params)
    return this.toOutput(searchResult)
  }

  private toOutput (searchResult: NaturezaOperacaoSearchResult): OutputPaginationNaturezaOperacao {
    const itens = searchResult.items.map(o => NaturezaOperacaoOutputMapper(o))
    return PaginationOutputMapper(itens, searchResult)
  }
}
