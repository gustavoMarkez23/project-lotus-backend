import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString, MaxLength } from 'class-validator'
import { type InputUpdateUnidadeMedidaDto } from '@/domain/dtos/module-estoque/unidade-medida-dtos'

export class UpdateUnidadeMedidaRequestDto implements Omit<InputUpdateUnidadeMedidaDto, 'codigo'> {
  @ApiProperty({
    description: 'Descrição'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
    descricao: string = ''
}
