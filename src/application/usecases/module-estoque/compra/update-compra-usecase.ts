import { CompraOutputMapper, type InputUpdateCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type UpdateCompra } from '@/domain/protocols/module-estoque/compra/update-compra'
import { BaseCompraUpdateUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
export class UpdateCompraUsecase extends BaseCompraUpdateUsecase implements UpdateCompra {
  async execute (input: InputUpdateCompraDto): Promise<OutputCompra> {
    const { id, ...data } = input
    const compra = await this.getEntity(id)
    compra.update(data)
    await this.updateCompra(compra, id)
    return CompraOutputMapper(compra)
  }
}
