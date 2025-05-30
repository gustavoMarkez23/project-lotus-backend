import { IsBoolean, IsDate, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator'
import { type MarcaProps } from '@/domain/entities/module-estoque/marca.entity'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'

export class MarcaRules {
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

  constructor ({ id, active, createdAt, deletedAt, description, updatedAt }: MarcaProps) {
    Object.assign(this, { id, description, active, createdAt, updatedAt, deletedAt })
  }
}
export class MarcaValidator extends ClassValidatorFields<MarcaProps> {
  validate (data: MarcaProps): boolean {
    return super.validate(new MarcaRules(data))
  }
}
export const MarcaValidatorFactory = (): MarcaValidator => (new MarcaValidator())
