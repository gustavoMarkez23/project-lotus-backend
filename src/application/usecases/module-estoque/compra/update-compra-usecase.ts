import { CompraOutputMapper, type InputUpdateCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type UpdateCompra } from '@/domain/protocols/module-estoque/compra/update-compra'
import { BaseCompraUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'

export class UpdateCompraUsecase extends BaseCompraUsecase implements UpdateCompra {
  constructor (
    getCompraRepository: GetCompraRepository,
    private readonly updateCompraRepository: UpdateCompraRepository
  ) {
    super(getCompraRepository)
  }

  async execute (input: InputUpdateCompraDto): Promise<OutputCompra> {
    const { id, ...data } = input
    const compra = await this.getEntity(id)
    compra.update(data)
    await this.updateCompraRepository.update(compra, id)
    return CompraOutputMapper(compra)
  }
}
