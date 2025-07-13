import { type SearchableRepository } from '@/application/protocols/common/searchable-repository'
import { type ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type ProdutoSearchParams } from '@/application/shared/search/produto/produto-search-params'
import { type ProdutoSearchResult } from '@/application/shared/search/produto/produto-search-result'

export interface SearchProdutoRepository extends SearchableRepository<ProdutoEntity, ProdutoSearchParams, ProdutoSearchResult> {}
