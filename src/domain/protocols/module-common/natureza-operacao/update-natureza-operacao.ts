import { type InputUpdateNaturezaOperacaoDto, type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface UpdateNaturezaOperacao extends UseCase<InputUpdateNaturezaOperacaoDto, OutputNaturezaOperacao> {}
