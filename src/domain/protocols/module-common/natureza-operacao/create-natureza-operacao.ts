import { type InputCreateNaturezaOperacaoDto, type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface CreateNaturezaOperacao extends UseCase<InputCreateNaturezaOperacaoDto, OutputNaturezaOperacao> {}
