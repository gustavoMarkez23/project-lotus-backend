import { type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface GetNaturezaOperacao extends UseCase<number, OutputNaturezaOperacao | null> {}
