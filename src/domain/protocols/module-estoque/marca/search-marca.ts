import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { type PaginationOutput } from '@/domain/dtos/module-common/pagination-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'
import { type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'

export type OutputPaginationMarca = PaginationOutput<OutputMarca>
export interface SearchMarca extends UseCase<InputSearch, OutputPaginationMarca> {}
