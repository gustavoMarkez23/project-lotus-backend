import { type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { CollectionPresenter } from '@/presentation/presenters/collection-presenter'
import { type OutputPaginationMarca } from '@/domain/protocols/module-estoque/marca'

export class MarcaPresenter {
  @ApiProperty({ description: 'Identificação da marca' })
    id: number

  @ApiProperty({ description: 'Descrição da marca' })
    descricao: string

  @ApiProperty({ description: 'Data de criação da marca' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
    createdAt: Date

  @ApiProperty({ description: 'Data de alteração da marca' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    updatedAt: Date | null

  @ApiProperty({ description: 'Data de exclusão da marca' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    deletedAt: Date | null

  @ApiProperty({ description: 'Status da marca' })
    active: boolean

  constructor (output: OutputMarca) {
    this.id = Number(output.id)
    this.descricao = output.descricao
    this.createdAt = output.createdAt
    this.updatedAt = output.updatedAt
    this.deletedAt = output.deletedAt
    this.active = output.active
  }
}

export class MarcaCollectionPresenter extends CollectionPresenter<MarcaPresenter> {
  readonly data: MarcaPresenter[]
  constructor (output: OutputPaginationMarca) {
    const { items, ...paginationProps } = output
    super(paginationProps)
    this.data = items.map(item => new MarcaPresenter(item))
  }
}
