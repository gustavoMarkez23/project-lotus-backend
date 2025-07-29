import { CompraOutputMapper, type InputCancelCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type CancelCompra } from '@/domain/protocols/module-estoque/compra/cancel-compra'
import { BaseCompraUpdateUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'

export class CancelCompraUsecase extends BaseCompraUpdateUsecase implements CancelCompra {
  async execute (input: InputCancelCompraDto): Promise<OutputCompra> {
    const compra = await this.getEntity(input.idCompra)
    compra.cancelar(input.motivoCancelamento)
    await this.updateCompra(compra, input.idCompra)
    return CompraOutputMapper(compra)
  }
}
