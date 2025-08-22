import { type FinishCompra } from '@/domain/protocols/module-estoque/compra'
import { type CreateLancamentoEstoqueEvent } from '@/domain/protocols/module-estoque/lancamento-estoque/create-lancamento-estoque.event'
import { CompraOutputMapper, type InputFinishCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type GetEstoqueByProdutoAndLocalEstoqueRepository } from '@/application/protocols/estoque/get-estoque-by-produto-and-localestoque-repository'
import { type SaveEstoqueRepository } from '@/application/protocols/estoque/save-estoque-repository'
import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'
import { BaseCompraUpdateUsecase } from '@/application/usecases/module-estoque/compra/base-compra-usecase'
import { type GetLocalEstoqueRepository } from '@/application/protocols/local-estoque/get-local-estoque-repository'
import { NotFoundError } from '@/domain/errors/not-found-error'

export class FinishCompraUsecase extends BaseCompraUpdateUsecase implements FinishCompra {
  constructor (
    private readonly unitOfWork: UnitOfWork,
    getCompraRepository: GetCompraRepository,
    private readonly getLocalEstoqueRepository: GetLocalEstoqueRepository,
    private readonly getEstoqueByProdutoAndLocalEstoqueRepository: GetEstoqueByProdutoAndLocalEstoqueRepository,
    private readonly saveEstoqueRepository: SaveEstoqueRepository,
    private readonly createLancamentoEstoqueHandler: CreateLancamentoEstoqueEvent,
    updateCompraRepository: UpdateCompraRepository
  ) {
    super(getCompraRepository, updateCompraRepository)
  }

  async execute (input: InputFinishCompraDto): Promise<OutputCompra> {
    return await this.unitOfWork.transaction(async () => {
      const allDomainEvents: any[] = []
      const compra = await this.getEntity(input.idCompra)
      await this.validateLocalEstoque(input.idLocalEstoque)

      compra.finalizar()

      for (const item of compra.itens) {
        let estoque = await this.getEstoqueByProdutoAndLocalEstoqueRepository.findByProdutoAndLocal(item.idProduto, input.idLocalEstoque)
        if (!estoque) {
          estoque = new EstoqueEntity({
            idProduto: item.idProduto,
            idLocalEstoque: input.idLocalEstoque,
            quantidade: 0
          })
        }
        estoque.entrada(item.quantidade)
        await this.saveEstoqueRepository.save(estoque)
        allDomainEvents.push(...estoque.pullDomainEvents())
      }

      for (const event of allDomainEvents) { await this.createLancamentoEstoqueHandler.handle(event) }

      await this.updateCompra(compra, input.idCompra)
      return CompraOutputMapper(compra)
    })
  }

  private async validateLocalEstoque (idLocalEstoque: number): Promise<void> {
    const localEstoque = await this.getLocalEstoqueRepository.findById(idLocalEstoque)
    if (!localEstoque) { throw new NotFoundError(`LocalEstoque not found using ID ${idLocalEstoque}`) }
  }
}
