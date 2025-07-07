import { type InputSearch } from '@/domain/dtos/module-common/shared-dtos'
import { type PaginationOutput } from '@/domain/dtos/module-common/pagination-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'
import { type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'

export type OutputPaginationNaturezaOperacao = PaginationOutput<OutputNaturezaOperacao>
export interface SearchNaturezaOperacao extends UseCase<InputSearch, OutputPaginationNaturezaOperacao> {}
