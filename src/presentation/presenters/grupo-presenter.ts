import { type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'

export class GrupoPresenter {
  @ApiProperty({ description: 'Identificação do grupo' })
    id: number

  @ApiProperty({ description: 'Descrição do grupo' })
    descricao: string

  @ApiProperty({ description: 'Data de criação do grupo' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
    createdAt: Date

  @ApiProperty({ description: 'Data de alteração do grupo' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    updatedAt: Date | null

  @ApiProperty({ description: 'Data de exclusão do grupo' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    deletedAt: Date | null

  @ApiProperty({ description: 'Status do grupo' })
    active: boolean

  constructor (output: OutputGrupo) {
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
