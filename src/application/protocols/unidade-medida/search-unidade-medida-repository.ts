import { type SearchableRepository } from '@/application/protocols/common/searchable-repository'
import { type UnidadeMedidaEntity } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { type UnidadeMedidaSearchParams } from '@/application/shared/search/unidade-medida/unidade-medida-search-params'
import { type UnidadeMedidaSearchResult } from '@/application/shared/search/unidade-medida/unidade-medida-search-result'

export interface SearchUnidadeMedidaRepository extends SearchableRepository<UnidadeMedidaEntity, UnidadeMedidaSearchParams, UnidadeMedidaSearchResult> {}
