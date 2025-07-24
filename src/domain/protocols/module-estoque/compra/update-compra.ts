import { type InputUpdateCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface UpdateCompra extends UseCase<InputUpdateCompraDto, OutputCompra> {}
