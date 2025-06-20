import { type InputCreateLocalEstoqueDto, type OutputLocalEstoque } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface CreateLocalEstoque extends UseCase<InputCreateLocalEstoqueDto, OutputLocalEstoque> {}
