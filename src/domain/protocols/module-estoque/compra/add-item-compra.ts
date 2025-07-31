import { type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type InputAddItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface AddItemCompra extends UseCase<InputAddItemCompraDto, OutputCompra> {}
