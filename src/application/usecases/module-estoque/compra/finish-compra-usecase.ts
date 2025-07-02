import { type FinishCompra } from '@/domain/protocols/module-estoque/compra'
import { type CreateLancamentoEstoque } from '@/domain/protocols/module-estoque/lancamento-estoque/create-lancamento-estoque'
import { CompraOutputMapper, type InputFinishCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { EstoqueEntity } from '@/domain/entities/module-estoque/estoque.entity'
import { type GetCompraRepository } from '@/application/protocols/compra/get-compra-repository'
import { type UpdateCompraRepository } from '@/application/protocols/compra/update-compra-repository'
import { type GetByProdutoAndLocalEstoqueRepository } from '@/application/protocols/estoque/get-by-produto-and-localestoque-repository'
import { type SaveEstoqueRepository } from '@/application/protocols/estoque/save-estoque-repository'
import { type UnitOfWork } from '@/application/protocols/common/unit-of-work'

export class FinishCompraUsecase implements FinishCompra {
  constructor (
    private readonly unitOfWork: UnitOfWork,
    private readonly getCompraRepository: GetCompraRepository,
    private readonly getByProdutoAndLocalEstoqueRepository: GetByProdutoAndLocalEstoqueRepository,
    private readonly saveEstoqueRepository: SaveEstoqueRepository,
    private readonly createLancamentoEstoqueHandler: CreateLancamentoEstoque,
    private readonly updateCompraRepository: UpdateCompraRepository
  ) {}

  async execute (input: InputFinishCompraDto): Promise<OutputCompra> {
    return await this.unitOfWork.transaction(async () => {
      const allDomainEvents: any[] = []
      const compra = await this.getCompraRepository.findById(input.idCompra)
      if (!compra) throw new NotFoundError(`Compra not found using ID ${input.idCompra}`)

      compra.finalizar()

      for (const item of compra.itens) {
        let estoque = await this.getByProdutoAndLocalEstoqueRepository.findByProdutoAndLocal(item.idProduto, input.idLocalEstoque)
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

      await this.updateCompraRepository.update(compra)

      return CompraOutputMapper(compra)
    })
  }
}
