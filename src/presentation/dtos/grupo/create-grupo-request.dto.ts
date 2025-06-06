import { type InputCreateGrupoDto } from '@/domain/dtos/module-estoque/grupo-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class CreateGrupoRequestDto implements InputCreateGrupoDto {
  @ApiProperty({
    description: 'Descrição do grupo'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
    descricao: string = ''
}
