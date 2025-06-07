import { type InputCreateUnidadeMedidaDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString, MaxLength, MinLength } from 'class-validator'

export class CreateUnidadeMedidaRequestDto implements InputCreateUnidadeMedidaDto {
  @ApiProperty({
    description: 'Unidade de Medida (ex: KG, LT)'
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(2)
    codigo: string = ''

  @ApiProperty({
    description: 'Descrição'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
    descricao: string = ''
}
