import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { CompraOutputMapper, type InputCancelCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type CancelCompra } from '@/domain/protocols/module-estoque/compra/cancel-compra'
import { BaseCompraUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'

export class CancelCompraUsecase extends BaseCompraUsecase implements CancelCompra {
  constructor (
    getCompraRepository: GetCompraRepository,
    private readonly updateCompraRepositoryStub: UpdateCompraRepository
  ) {
    super(getCompraRepository)
  }

  async execute (input: InputCancelCompraDto): Promise<OutputCompra> {
    const compra = await this.getEntity(input.idCompra)
    compra.cancelar(input.motivoCancelamento)

    await this.updateCompraRepositoryStub.update(compra, input.idCompra)
    return CompraOutputMapper(compra)
  }
}
