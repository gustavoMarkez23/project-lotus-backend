import { type InputAddItemCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface AddItemCompra extends UseCase<InputAddItemCompraDto, OutputCompra> {}
