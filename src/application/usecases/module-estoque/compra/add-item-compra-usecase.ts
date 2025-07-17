import { type AddItemCompra } from '@/domain/protocols/module-estoque/compra'
import { BaseCompraUsecase } from './base-compra-usecase'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { CompraOutputMapper, type InputAddItemCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'

export class AddItemCompraUsecase extends BaseCompraUsecase implements AddItemCompra {
  constructor (
    getCompraRepository: GetCompraRepository,
    private readonly updateCompraRepository: UpdateCompraRepository
  ) {
    super(getCompraRepository)
  }

  async execute (input: InputAddItemCompraDto): Promise<OutputCompra> {
    const { idCompra, itens } = input
    const compra = await this.getEntity(idCompra)

    for (const item of itens) { compra.addItem(item.idProduto, item.quantidade, item.valorUnitario) }

    await this.updateCompraRepository.update(compra, idCompra)
    return CompraOutputMapper(compra)
  }
}
