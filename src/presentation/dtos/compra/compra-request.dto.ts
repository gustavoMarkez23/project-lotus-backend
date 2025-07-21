import { type InputCreateCompraDto } from '@/domain/dtos/module-estoque/compra-dtos'
import { MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'
import { ApiProperty } from '@nestjs/swagger'
import { IsArray, IsDate, IsEnum, IsNotEmpty, IsNumber, IsOptional, Min, ValidateNested } from 'class-validator'
import { CreateCompraItemRequestDto } from './compra-item-request.dto'
import { Type } from 'class-transformer'

export class CreateCompraRequestDto implements InputCreateCompraDto {
  @ApiProperty({ example: 1, description: 'ID da natureza de operação' })
  @IsNumber()
  @IsNotEmpty()
    idNaturezaOperacao!: number

  @ApiProperty({ example: '2025-07-19', description: 'Data da compra no formato YYYY-MM-DD' })
  @Type(() => Date)
  @IsDate()
  @IsNotEmpty()
    dataCompra!: Date

  @ApiProperty({ enum: MetodoPagamento, description: 'Método de pagamento utilizado' })
  @IsEnum(MetodoPagamento)
  @IsNotEmpty()
    metodoPagamento!: MetodoPagamento

  @ApiProperty({ example: 10.0, description: 'Valor de desconto aplicado', required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
    valorDesconto?: number

  @ApiProperty({ example: 15.0, description: 'Valor do frete', required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
    valorFrete?: number

  @ApiProperty({ example: 5.0, description: 'Outras despesas adicionais', required: false })
  @IsNumber()
  @IsOptional()
  @Min(0)
    valorOutrasDespesas?: number

  @ApiProperty({
    type: [CreateCompraItemRequestDto],
    description: 'Lista de itens da compra',
    required: false
  })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateCompraItemRequestDto)
  @IsOptional()
    itens?: CreateCompraItemRequestDto[]
}
