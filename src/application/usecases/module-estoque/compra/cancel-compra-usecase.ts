import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { CompraOutputMapper, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { type CancelCompra } from '@/domain/protocols/module-estoque/compra/cancel-compra'

export class CancelCompraUsecase implements CancelCompra {
  constructor (
    private readonly getCompraRepository: GetCompraRepository,
    private readonly updateCompraRepositoryStub: UpdateCompraRepository
  ) {}

  async execute (input: number): Promise<OutputCompra> {
    const compra = await this.getCompraRepository.findById(input)
    if (!compra) throw new NotFoundError(`Compra not found using ID ${input}`)

    compra.cancelar()
    await this.updateCompraRepositoryStub.update(compra)
    return CompraOutputMapper(compra)
  }
}
