import { type InputCompraItemDto } from '@/domain/dtos/module-estoque/compra-item-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { IsNotEmpty, IsNumber, Min, ValidateNested } from 'class-validator'

export class CreateCompraItemRequestDto implements InputCompraItemDto {
  @ApiProperty({ example: 1, description: 'ID do produto' })
  @IsNumber()
  @IsNotEmpty()
    idProduto!: number

  @ApiProperty({ example: 5, description: 'Quantidade do item comprado', minimum: 1 })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
    quantidade!: number

  @ApiProperty({ example: 19.99, description: 'Valor unitário do produto', minimum: 0 })
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
    valorUnitario!: number
}

export class CreateCompraItemsRequestDto {
  @IsNotEmpty()
  @ApiProperty({ type: [CreateCompraItemRequestDto] })
  @ValidateNested({ each: true })
  @Type(() => CreateCompraItemRequestDto)
    itens!: CreateCompraItemRequestDto[]
}

export class UpdateCompraItemRequestDto {
  @ApiProperty({ example: 5, description: 'Quantidade do item comprado', minimum: 1 })
  @IsNumber()
  @Min(1)
  @IsNotEmpty()
    quantidade!: number

  @ApiProperty({ example: 19.99, description: 'Valor unitário do produto', minimum: 0 })
  @IsNumber()
  @Min(0)
  @IsNotEmpty()
    valorUnitario!: number
}
