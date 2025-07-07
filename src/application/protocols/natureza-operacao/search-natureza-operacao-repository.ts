import { type SearchableRepository } from '@/application/protocols/common/searchable-repository'
import { type NaturezaOperacaoSearchParams } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-params'
import { type NaturezaOperacaoSearchResult } from '@/application/shared/search/natureza-operacao/natureza-operacao-search-result'
import { type NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'

export interface SearchNaturezaOperacaoRepository extends SearchableRepository<NaturezaOperacaoEntity, NaturezaOperacaoSearchParams, NaturezaOperacaoSearchResult> {}
