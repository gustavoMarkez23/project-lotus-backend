import { type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { Transform, Type } from 'class-transformer'
import { CompraItemPresenter } from '@/presentation/presenters/compra-item.presenter'
import { type OutputCompraItem } from '@/domain/dtos/module-estoque/compra-item-dtos'

export class CompraPresenter {
  @ApiProperty({ description: 'Identificação da compra' })
    id: number

  @ApiProperty({ description: 'Identificador da natureza da operação' })
    idNaturezaOperacao: number

  @ApiProperty({ description: 'Data da compra' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
    dataCompra: Date

  @ApiProperty({ description: 'Situação da compra' })
    situacao: string

  @ApiProperty({ description: 'Método de pagamento' })
    metodoPagamento: string

  @ApiProperty({ description: 'Valor de desconto aplicado' })
    valorDesconto: number

  @ApiProperty({ description: 'Valor do frete' })
    valorFrete: number

  @ApiProperty({ description: 'Outras despesas' })
    valorOutrasDespesas: number

  @ApiProperty({ description: 'Valor dos produtos' })
    valorProdutos: number

  @ApiProperty({ description: 'Motivo do cancelamento da compra' })
    motivoCancelamento: string | null

  @ApiProperty({ description: 'Valor total da compra' })
    valorTotal: number

  @ApiProperty({ description: 'Itens da compra', type: () => [CompraItemPresenter] })
  @Type(() => CompraItemPresenter)
    itens: OutputCompraItem[]

  @ApiProperty({ description: 'Data de criação' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
    createdAt: Date

  @ApiProperty({ description: 'Data de alteração' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    updatedAt: Date | null

  @ApiProperty({ description: 'Data de exclusão' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    deletedAt: Date | null

  @ApiProperty({ description: 'Compra ativa' })
    active: boolean

  constructor (output: OutputCompra) {
    this.id = Number(output.id)
    this.idNaturezaOperacao = output.idNaturezaOperacao
    this.dataCompra = output.dataCompra
    this.situacao = output.situacao
    this.metodoPagamento = output.metodoPagamento
    this.valorDesconto = output.valorDesconto
    this.valorFrete = output.valorFrete
    this.valorOutrasDespesas = output.valorOutrasDespesas
    this.valorProdutos = output.valorProdutos
    this.valorTotal = output.valorTotal
    this.itens = output.itens
    this.createdAt = output.createdAt
    this.updatedAt = output.updatedAt
    this.deletedAt = output.deletedAt
    this.active = output.active
    this.motivoCancelamento = output.motivoCancelamento
  }
}

// export class CompraCollectionPresenter extends CollectionPresenter<CompraPresenter> {
//   readonly data: CompraPresenter[]
//   constructor (output: OutputPaginationCompra) {
//     const { items, ...paginationProps } = output
//     super(paginationProps)
//     this.data = items.map(item => new CompraPresenter(item))
//   }
// }
