import { type InputCreateProdutoDto } from '@/domain/dtos/module-common/produto-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsNumber, IsString, MaxLength, Min } from 'class-validator'

export class CreateProdutoRequestDto implements InputCreateProdutoDto {
  @ApiProperty({
    description: 'Descrição do produto',
    example: 'Camisa Polo Masculina',
    maxLength: 30
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
    descricao!: string

  @ApiProperty({
    description: 'Valor de venda à vista',
    example: 49.9,
    minimum: 0,
    type: 'number',
    format: 'decimal'
  })
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
    valorVendaVista!: number

  @ApiProperty({
    description: 'Valor de venda a prazo',
    example: 59.9,
    minimum: 0,
    type: 'number',
    format: 'decimal'
  })
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
    valorVendaPrazo!: number

  @ApiProperty({
    description: 'Valor de custo do produto',
    example: 30.00,
    minimum: 0,
    type: 'number',
    format: 'decimal'
  })
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
    valorCusto!: number

  @ApiProperty({
    description: 'Margem de lucro percentual',
    example: 20.0,
    minimum: 0,
    type: 'number',
    format: 'decimal',
    maximum: 100
  })
  @IsNumber()
  @IsNotEmpty()
  @Min(0)
    margemLucro!: number

  @ApiProperty({
    description: 'Código de barras do produto',
    example: '7891234567890',
    maxLength: 20
  })
  @IsString()
  @MaxLength(20)
  @IsNotEmpty()
    codigoBarra!: string

  @ApiProperty({
    description: 'ID da marca do produto',
    example: 2
  })
  @IsNumber()
  @IsNotEmpty()
    idMarca!: number

  @ApiProperty({
    description: 'ID do grupo ao qual o produto pertence',
    example: 1
  })
  @IsNumber()
  @IsNotEmpty()
    idGrupo!: number

  @ApiProperty({
    description: 'ID da unidade de medida (ex: "kg", "un")',
    example: 'un'
  })
  @IsString()
  @IsNotEmpty()
    idUnidadeMedida!: string
}
