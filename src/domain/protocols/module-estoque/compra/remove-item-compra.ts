import { type InputRemoveItemCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface RemoveItemCompra extends UseCase<InputRemoveItemCompraDto, OutputCompra> {}
