import { IsBoolean, IsDate, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'
import { type GrupoProps } from '@/domain/entities/module-estoque/grupo.entity'

export class GrupoRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @MaxLength(30)
  @IsString()
  @IsNotEmpty()
    description!: string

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

  constructor ({ id, active, createdAt, deletedAt, description, updatedAt }: GrupoProps) {
    Object.assign(this, { id, description, active, createdAt, updatedAt, deletedAt })
  }
}
export class GrupoValidator extends ClassValidatorFields<GrupoProps> {
  validate (data: GrupoProps): boolean {
    return super.validate(new GrupoRules(data))
  }
}
export const GrupoValidatorFactory = (): GrupoValidator => (new GrupoValidator())
