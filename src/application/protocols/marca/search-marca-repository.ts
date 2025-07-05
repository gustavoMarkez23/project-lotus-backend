import { type MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type SearchableRepository } from '@/application/protocols/common/searchable-repository'
import { type MarcaSearchParams } from '@/application/shared/search/marca/marca-search-params'
import { type MarcaSearchResult } from '@/application/shared/search/marca/marca-search-result'

export interface SearchMarcaRepository extends SearchableRepository<MarcaEntity, MarcaSearchParams, MarcaSearchResult> {}
