import { type OutputCompraItem } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { ApiProperty } from '@nestjs/swagger'

export class CompraItemPresenter {
  @ApiProperty({ description: 'ID do item de compra' })
    id: number

  @ApiProperty({ description: 'ID do produto' })
    idProduto: number

  @ApiProperty({ description: 'Quantidade comprada' })
    quantidade: number

  @ApiProperty({ description: 'Valor unitário do produto' })
    valorUnitario: number

  @ApiProperty({ description: 'Valor total do item' })
    valorTotal: number

  constructor (output: OutputCompraItem) {
    this.id = Number(output.id)
    this.idProduto = output.idProduto
    this.quantidade = output.quantidade
    this.valorUnitario = output.valorUnitario
    this.valorTotal = output.valorTotal
  }
}
