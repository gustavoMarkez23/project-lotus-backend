import { IsDate, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator'
import { type LancamentoEstoqueProps } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { LancamentoEstoqueOrigem } from '@/domain/enums/lancamento-estoque-origem.enum'
import { LancamentoEstoqueTipo } from '@/domain/enums/lancamento-estoque-tipo.enum'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'

export class LancamentoEstoqueRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @IsNumber()
  @IsNotEmpty()
    idLocalEstoque!: number

  @IsNumber()
  @IsNotEmpty()
    idProduto!: number

  @IsNumber()
  @IsNotEmpty()
    quantidade!: number

  @IsEnum(LancamentoEstoqueOrigem)
  @IsNotEmpty()
    origem!: LancamentoEstoqueOrigem

  @IsEnum(LancamentoEstoqueTipo)
  @IsNotEmpty()
    tipo!: LancamentoEstoqueTipo

  @IsNumber()
  @IsOptional()
    idReferencia?: number

  @MaxLength(50)
  @IsString()
  @IsOptional()
    observacao?: string

  @IsDate()
  @IsOptional()
    data?: Date

  constructor ({ id, idLocalEstoque, idProduto, quantidade, origem, tipo, idReferencia, observacao, data }: LancamentoEstoqueProps) {
    Object.assign(this, { id, idLocalEstoque, idProduto, quantidade, origem, tipo, idReferencia, observacao, data })
  }
}
export class LancamentoEstoqueValidator extends ClassValidatorFields<LancamentoEstoqueProps> {
  validate (data: LancamentoEstoqueProps): boolean {
    return super.validate(new LancamentoEstoqueRules(data))
  }
}
export const LancamentoEstoqueValidatorFactory = (): LancamentoEstoqueValidator => (new LancamentoEstoqueValidator())
