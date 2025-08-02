import { CompraOutputMapper, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type InputRemoveItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { type RemoveItemCompra } from '@/domain/protocols/module-estoque/compra'
import { BaseCompraUpdateUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'

export class RemoveItemCompraUsecase extends BaseCompraUpdateUsecase implements RemoveItemCompra {
  async execute (input: InputRemoveItemCompraDto): Promise<OutputCompra> {
    const compra = await this.getEntity(input.idCompra)
    compra.removeItem(input.idItem)
    await this.updateCompra(compra, input.idCompra)
    return CompraOutputMapper(compra)
  }
}
