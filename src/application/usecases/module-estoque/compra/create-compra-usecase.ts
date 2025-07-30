import { type CreateCompraRepository } from '@/application/protocols/compra/create-compra-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { CompraOutputMapper, type InputCreateCompraDto, type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { CompraBuilder } from '@/domain/factories/compra-builder'
import { type CreateCompra } from '@/domain/protocols/module-estoque/compra/create-compra'
import { type ValidateCompraItem } from '@/domain/protocols/module-estoque/compra/validate-compra-item'

export class CreateCompraUsecase implements CreateCompra {
  constructor (
    private readonly getNaturezaOperacaoRepository: GetNaturezaOperacaoRepository,
    private readonly validadeCompraItemHandler: ValidateCompraItem,
    private readonly createCompraRepository: CreateCompraRepository
  ) {}

  async execute (input: InputCreateCompraDto): Promise<OutputCompra> {
    await this.validateNaturezaOperacao(input.idNaturezaOperacao)
    await this.validadeCompraItemHandler.handle(input.itens ?? [])
    const entity = CompraBuilder.build(input)
    const output = await this.createCompraRepository.create(entity)
    return CompraOutputMapper(output)
  }

  private async validateNaturezaOperacao (idNaturezaOperacao: number): Promise<void> {
    const grupo = await this.getNaturezaOperacaoRepository.findById(idNaturezaOperacao)
    if (!grupo) throw new NotFoundError(`NaturezaOperacao not found using ID ${idNaturezaOperacao}`)
  }
}
