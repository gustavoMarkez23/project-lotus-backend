import { type OutputLocalEstoque } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'

export class LocalEstoquePresenter {
  @ApiProperty({ description: 'Identificação do local estoque' })
    id: number

  @ApiProperty({ description: 'Descrição do local estoque' })
    descricao: string

  @ApiProperty({ description: 'Data de criação do local estoque' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
    createdAt: Date

  @ApiProperty({ description: 'Data de alteração do local estoque' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    updatedAt: Date | null

  @ApiProperty({ description: 'Data de exclusão do local estoque' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    deletedAt: Date | null

  @ApiProperty({ description: 'Status do local estoque' })
    active: boolean

  constructor (output: OutputLocalEstoque) {
    this.id = Number(output.id)
    this.descricao = output.descricao
    this.createdAt = output.createdAt
    this.updatedAt = output.updatedAt
    this.deletedAt = output.deletedAt
    this.active = output.active
  }
}

// export class MarcaCollectionPresenter extends CollectionPresenter {
//   data: MarcaPresenter[]
//   constructor (output: OutputPaginationMarca) {
//     const { items, ...paginationProps } = output
//     super(paginationProps)
//     this.data = items.map(item => new MarcaPresenter(item))
//   }
// }
