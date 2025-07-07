import { type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { CollectionPresenter } from '@/presentation/presenters/collection-presenter'
import { type OutputPaginationNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/search-natureza-operacao'

export class NaturezaOperacaoPresenter {
  @ApiProperty({ description: 'Identificação da natureza de operação' })
    id: number

  @ApiProperty({ description: 'Descrição da natureza de operação' })
    descricao: string

  @ApiProperty({ description: 'Código Fiscal de Operações e Prestações (CFOP)' })
    cfop: string

  @ApiProperty({ description: 'Data de criação da natureza de operação' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
    createdAt: Date

  @ApiProperty({ description: 'Data de alteração da natureza de operação' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    updatedAt: Date | null

  @ApiProperty({ description: 'Data de exclusão da natureza de operação' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    deletedAt: Date | null

  @ApiProperty({ description: 'Status da natureza de operação' })
    active: boolean

  constructor (output: OutputNaturezaOperacao) {
    this.id = Number(output.id)
    this.cfop = output.cfop
    this.descricao = output.descricao
    this.createdAt = output.createdAt
    this.updatedAt = output.updatedAt
    this.deletedAt = output.deletedAt
    this.active = output.active
  }
}

export class NaturezaOperacaoCollectionPresenter extends CollectionPresenter<NaturezaOperacaoPresenter> {
  readonly data: NaturezaOperacaoPresenter[]
  constructor (output: OutputPaginationNaturezaOperacao) {
    const { items, ...paginationProps } = output
    super(paginationProps)
    this.data = items.map(item => new NaturezaOperacaoPresenter(item))
  }
}
