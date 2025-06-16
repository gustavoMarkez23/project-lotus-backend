import { type InputCreateNaturezaOperacaoDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString, MaxLength } from 'class-validator'

export class CreateNaturezaOperacaoRequestDto implements InputCreateNaturezaOperacaoDto {
  @ApiProperty({
    description: 'Descrição da natureza de operação'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
    descricao: string = ''

  @ApiProperty({
    description: 'CFOP (Código Fiscal de Operações e Prestações). Código utilizado para identificar a natureza da operação de circulação de mercadorias ou prestação de serviços. Exemplo: 5102, 6108.'
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(4)
    cfop: string = ''
}
