import { IsBoolean, IsDate, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'
import { type NaturezaOperacaoProps } from '@/domain/entities/module-common/natureza-operacao.entity'

export class NaturezaOperacaoRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @MaxLength(30)
  @IsString()
  @IsNotEmpty()
    descricao!: string

  @MaxLength(4)
  @IsString()
  @IsNotEmpty()
    cfop!: string

  @IsOptional()
  @IsBoolean()
    active?: boolean

  @IsDate()
  @IsOptional()
    createdAt?: Date

  @IsDate()
  @IsOptional()
    updatedAt?: Date

  @IsDate()
  @IsOptional()
    deletedAt?: Date

  constructor ({ id, active, createdAt, deletedAt, descricao, updatedAt, cfop }: NaturezaOperacaoProps) {
    Object.assign(this, { id, descricao, active, createdAt, updatedAt, deletedAt, cfop })
  }
}
export class NaturezaOperacaoValidator extends ClassValidatorFields<NaturezaOperacaoProps> {
  validate (data: NaturezaOperacaoProps): boolean {
    return super.validate(new NaturezaOperacaoRules(data))
  }
}
export const NaturezaOperacaoValidatorFactory = (): NaturezaOperacaoValidator => (new NaturezaOperacaoValidator())
