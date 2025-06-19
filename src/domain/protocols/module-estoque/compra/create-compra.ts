import { type InputCreateCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface CreateCompra extends UseCase<InputCreateCompraDto, OutputCompra> {}
