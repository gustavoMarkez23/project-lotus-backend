import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { type PaginationOutput } from '@/domain/dtos/module-common/pagination-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'
import { type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'

export type OutputPaginationUnidadeMedida = PaginationOutput<OutputUnidadeMedida>
export interface SearchUnidadeMedida extends UseCase<InputSearch, OutputPaginationUnidadeMedida> {}
