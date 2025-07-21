import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type GetManyProdutoRepository } from '@/application/protocols/produto/get-many-produto-repository'
import { CompraOutputMapper, type InputCreateCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { CompraBuilder } from '@/domain/factories/compra-builder'
import { type CreateCompra } from '@/domain/protocols/module-estoque/compra/create-compra'

export class CreateCompraUsecase implements CreateCompra {
  constructor (
    private readonly getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
    private readonly getManyProdutoRepository: GetManyProdutoRepository,
    private readonly createCompraRepository: CreateCompraRepository
  ) {}

  async execute (input: InputCreateCompraDto): Promise<OutputCompra> {
    await this.validateNaturezaOperacao(input.idNaturezaOperacao)
    await this.validateProduto(input.itens ?? [])
    const entity = CompraBuilder.build(input)
    const output = await this.createCompraRepository.create(entity)
    return CompraOutputMapper(output)
  }

  private async validateNaturezaOperacao (idNaturezaOperacao: number): Promise<void> {
    const grupo = await this.getNaturezaOperacaoRepository.findById(idNaturezaOperacao)
    if (!grupo) throw new NotFoundError(`NaturezaOperacao not found using ID ${idNaturezaOperacao}`)
  }

  private async validateProduto (itens: CompraItemProps[]): Promise<void> {
    if (!itens.length) return
    const idItens = itens.map(item => item.idProduto)
    const foundItens = await this.getManyProdutoRepository.findManyById(idItens)
    const idFoundItens = foundItens.map(item => item.id)
    const notFoundItens = idItens.filter(id => !idFoundItens.includes(id))
    if (notFoundItens.length > 0) {
      throw new NotFoundError(`Produtos not found using IDs ${notFoundItens.join(', ')}`)
    }
  }
}
