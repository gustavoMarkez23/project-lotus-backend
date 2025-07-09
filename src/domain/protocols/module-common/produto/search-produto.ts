import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { type PaginationOutput } from '@/domain/dtos/module-common/pagination-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'
import { type OutputProduto } from '@/domain/dtos/module-common/produto-dtos'

export type OutputPaginationProduto = PaginationOutput<OutputProduto>
export interface SearchProduto extends UseCase<InputSearch, OutputPaginationProduto> {}
