import { type InputFinishCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface FinishCompra extends UseCase<InputFinishCompraDto, OutputCompra> {}
