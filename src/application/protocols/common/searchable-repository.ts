import { type SearchParams } from '@/application/shared/search/search-params'
import { type SearchResult } from '@/application/shared/search/search-result'
import { type Entity } from '@/domain/entities/module-common/entity'

export interface SearchableRepository<E extends Entity, Params extends SearchParams, Result extends SearchResult<E>> {
  search(props: Params): Promise<Result>
}
