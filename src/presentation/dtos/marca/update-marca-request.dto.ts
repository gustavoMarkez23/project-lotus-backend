import { type InputUpdateMarcaDto } from '@/domain/dtos/module-estoque/marca-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class UpdateMarcaRequestDto implements Omit<InputUpdateMarcaDto, 'id'> {
  @ApiProperty({
    description: 'Descrição da marca'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
    descricao!: string
}
