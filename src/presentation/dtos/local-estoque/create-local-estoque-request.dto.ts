import { type InputCreateLocalEstoqueDto } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class CreateLocalEstoqueRequestDto implements InputCreateLocalEstoqueDto {
  @ApiProperty({
    description: 'Descrição do grupo'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
    descricao: string = ''
}
