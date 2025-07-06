import { type SearchableRepository } from '@/application/protocols/common/searchable-repository'
import { type GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { type GrupoSearchParams } from '@/application/shared/search/grupo/grupo-search-params'
import { type GrupoSearchResult } from '@/application/shared/search/grupo/grupo-search-result'

export interface SearchGrupoRepository extends SearchableRepository<GrupoEntity, GrupoSearchParams, GrupoSearchResult> {}
