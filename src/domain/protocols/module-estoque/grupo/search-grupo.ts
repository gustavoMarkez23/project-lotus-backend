import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type PaginationOutput } from '@/domain/dtos/module-common/pagination-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export type OutputPaginationGrupo = PaginationOutput<OutputGrupo>
export interface SearchGrupo extends UseCase<InputSearch, OutputPaginationGrupo> {}
