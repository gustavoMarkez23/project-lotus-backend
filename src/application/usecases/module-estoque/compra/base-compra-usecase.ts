import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type CompraEntity } from '@/domain/entities/module-estoque/compra.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'

export abstract class BaseCompraUsecase {
  constructor (
    protected readonly getCompraRepository: GetCompraRepository
  ) {}

  protected async getEntity (id: number): Promise<CompraEntity> {
    const entity = await this.getCompraRepository.findById(id)
    if (!entity) throw new NotFoundError(`Compra not found using ID ${id}`)
    return entity
  }
}

export abstract class BaseCompraUpdateUsecase extends BaseCompraUsecase {
  constructor (
    getCompraRepository: GetCompraRepository,
    protected readonly updateCompraRepository: UpdateCompraRepository
  ) {
    super(getCompraRepository)
  }

  protected async updateCompra (compra: CompraEntity, id: number): Promise<void> {
    await this.updateCompraRepository.update(compra, id)
  }
}
