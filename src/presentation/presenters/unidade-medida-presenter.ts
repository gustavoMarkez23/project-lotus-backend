import { type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { CollectionPresenter } from '@/presentation/presenters/collection-presenter'
import { type OutputPaginationUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida'

export class UnidadeMedidaPresenter {
  @ApiProperty({ description: 'Unidade de Medida (ex: KG, LT)' })
    codigo: string

  @ApiProperty({ description: 'Descrição da unidade de medida' })
    descricao: string

  @ApiProperty({ description: 'Data de criação da unidade de medida' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
    createdAt: Date

  @ApiProperty({ description: 'Data de alteração da unidade de medida' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    updatedAt: Date | null

  @ApiProperty({ description: 'Data de exclusão da unidade de medida' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    deletedAt: Date | null

  @ApiProperty({ description: 'Status da unidade de medida' })
    active: boolean

  constructor (output: OutputUnidadeMedida) {
    this.codigo = output.codigo
    this.descricao = output.descricao
    this.createdAt = output.createdAt
    this.updatedAt = output.updatedAt
    this.deletedAt = output.deletedAt
    this.active = output.active
  }
}

export class UnidadeMedidaCollectionPresenter extends CollectionPresenter<UnidadeMedidaPresenter> {
  readonly data: UnidadeMedidaPresenter[]
  constructor (output: OutputPaginationUnidadeMedida) {
    const { items, ...paginationProps } = output
    super(paginationProps)
    this.data = items.map(item => new UnidadeMedidaPresenter(item))
  }
}
