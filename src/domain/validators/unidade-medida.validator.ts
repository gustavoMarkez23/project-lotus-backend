import { IsBoolean, IsDate, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'
import { type UnidadeMedidaProps } from '@/domain/entities/module-estoque/unidade-medida.entity'

export class UnidadeMedidaRules {
  @IsNotEmpty()
  @IsString()
  @MaxLength(2)
    codigo!: string

  @MaxLength(30)
  @IsString()
  @IsNotEmpty()
    descricao!: string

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

  constructor ({ codigo, active, createdAt, deletedAt, descricao, updatedAt }: UnidadeMedidaProps) {
    Object.assign(this, { codigo, descricao, active, createdAt, updatedAt, deletedAt })
  }
}

export class UnidadeMedidaValidator extends ClassValidatorFields<UnidadeMedidaProps> {
  validate (data: UnidadeMedidaProps): boolean {
    return super.validate(new UnidadeMedidaRules(data))
  }
}
export const UnidadeMedidaValidatorFactory = (): UnidadeMedidaValidator => (new UnidadeMedidaValidator())
