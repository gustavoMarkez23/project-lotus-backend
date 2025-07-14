import { type InputUpdateProdutoDto } from '@/domain/dtos/module-common/produto-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { IsNumber, IsOptional, IsString, MaxLength, Min } from 'class-validator'

export class UpdateProdutoRequestDto implements Omit<InputUpdateProdutoDto, 'id'> {
  @ApiProperty({
    description: 'Descrição do produto',
    example: 'Camisa Polo Masculina',
    maxLength: 30
  })
  @IsString()
  @IsOptional()
  @MaxLength(30)
    descricao?: string

  @ApiProperty({
    description: 'Valor de venda à vista',
    example: 49.9,
    minimum: 0,
    type: 'number',
    format: 'decimal'
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
    valorVendaVista?: number

  @ApiProperty({
    description: 'Valor de venda a prazo',
    example: 59.9,
    minimum: 0,
    type: 'number',
    format: 'decimal'
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
    valorVendaPrazo?: number

  @ApiProperty({
    description: 'Valor de custo do produto',
    example: 30.00,
    minimum: 0,
    type: 'number',
    format: 'decimal'
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
    valorCusto?: number

  @ApiProperty({
    description: 'Margem de lucro percentual',
    example: 20.0,
    minimum: 0,
    type: 'number',
    format: 'decimal',
    maximum: 100
  })
  @IsNumber()
  @IsOptional()
  @Min(0)
    margemLucro?: number

  @ApiProperty({
    description: 'Código de barras do produto',
    example: '7891234567890',
    maxLength: 20
  })
  @IsString()
  @IsOptional()
  @MaxLength(20)
    codigoBarra?: string

  @ApiProperty({
    description: 'ID da marca do produto',
    example: 2
  })
  @IsNumber()
  @IsOptional()
    idMarca?: number

  @ApiProperty({
    description: 'ID do grupo ao qual o produto pertence',
    example: 1
  })
  @IsNumber()
  @IsOptional()
    idGrupo?: number

  @ApiProperty({
    description: 'ID da unidade de medida (ex: "kg", "un")',
    example: 'un'
  })
  @IsString()
  @IsOptional()
    idUnidadeMedida?: string
}
