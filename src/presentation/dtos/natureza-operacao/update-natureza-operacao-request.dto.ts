import { type InputUpdateNaturezaOperacaoDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { ApiPropertyOptional } from '@nestjs/swagger'
import { IsOptional, IsString, MaxLength } from 'class-validator'

export class UpdateNaturezaOperacaoRequestDto implements Omit<InputUpdateNaturezaOperacaoDto, 'id'> {
  @ApiPropertyOptional({ description: 'Descrição da natureza de operação' })
  @IsString()
  @IsOptional()
  @MaxLength(30)
    descricao?: string

  @ApiPropertyOptional({
    description: 'CFOP (Código Fiscal de Operações e Prestações). Código utilizado para identificar a natureza da operação de circulação de mercadorias ou prestação de serviços. Exemplo: 5102, 6108.'
  })
  @IsString()
  @IsOptional()
  @MaxLength(4)
    cfop?: string
}
