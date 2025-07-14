import { type OutputProduto } from '@/domain/dtos/module-common/produto-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { Transform, Type } from 'class-transformer'
import { CollectionPresenter } from '@/presentation/presenters/collection-presenter'
import { type OutputPaginationProduto } from '@/domain/protocols/module-common/produto'
import { MarcaPresenter } from '@/presentation/presenters/marca-presenter'
import { GrupoPresenter } from '@/presentation/presenters/grupo-presenter'

export class ProdutoPresenter {
  @ApiProperty({ description: 'Identificação do produto' })
    id: number | null

  @ApiProperty({ description: 'Descrição do produto' })
    descricao: string

  @ApiProperty({ description: 'Valor de venda à vista do produto' })
    valorVendaVista: number

  @ApiProperty({ description: 'Valor de venda a prazo do produto' })
    valorVendaPrazo: number

  @ApiProperty({ description: 'Código de barras do produto' })
    codigoBarra: string

  @ApiProperty({ description: 'Valor de custo do produto' })
    valorCusto: number

  @ApiProperty({ description: 'Margem de lucro do produto' })
    margemLucro: number

  @ApiProperty({ description: 'ID do grupo do produto' })
    idGrupo: number

  @ApiProperty({ description: 'ID da marca do produto' })
    idMarca: number

  @ApiProperty({ description: 'ID da unidade de medida do produto' })
    idUnidadeMedida: string

  @ApiProperty({ description: 'Data de criação do produto' })
  @Transform(({ value }: { value: Date }) => value.toISOString())
    createdAt: Date

  @ApiProperty({ description: 'Data de atualização do produto' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    updatedAt: Date | null

  @ApiProperty({ description: 'Data de exclusão do produto' })
  @Transform(({ value }: { value: Date | null }) => value ? value.toISOString() : null)
    deletedAt: Date | null

  @ApiProperty({ description: 'Status do produto' })
    active: boolean

  @ApiProperty({ description: 'Dados da marca do produto', type: MarcaPresenter })
  @Type(() => MarcaPresenter)
    marca?: MarcaPresenter

  @ApiProperty({ description: 'Dados do grupo do produto', type: GrupoPresenter })
  @Type(() => GrupoPresenter)
    grupo?: GrupoPresenter

  constructor (output: OutputProduto) {
    this.id = output.id
    this.descricao = output.descricao
    this.valorVendaVista = output.valorVendaVista
    this.valorVendaPrazo = output.valorVendaPrazo
    this.codigoBarra = output.codigoBarra
    this.valorCusto = output.valorCusto
    this.margemLucro = output.margemLucro
    this.idGrupo = output.idGrupo
    this.idMarca = output.idMarca
    this.idUnidadeMedida = output.idUnidadeMedida
    this.createdAt = output.createdAt
    this.updatedAt = output.updatedAt
    this.deletedAt = output.deletedAt
    this.active = output.active
    if (output.grupo) this.grupo = new GrupoPresenter(output.grupo)
    if (output.marca) this.marca = new MarcaPresenter(output.marca)
  }
}

export class ProdutoCollectionPresenter extends CollectionPresenter<ProdutoPresenter> {
  readonly data: ProdutoPresenter[]
  constructor (output: OutputPaginationProduto) {
    const { items, ...paginationProps } = output
    super(paginationProps)
    this.data = items.map(item => new ProdutoPresenter(item))
  }
}
