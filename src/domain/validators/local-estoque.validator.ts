import { IsBoolean, IsDate, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'
import { type LocalEstoqueProps } from '@/domain/entities/module-estoque/local-estoque.entity'

export class LocalEstoqueRules {
  @IsOptional()
  @IsNumber()
    id?: number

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

  constructor ({ id, active, createdAt, deletedAt, descricao, updatedAt }: LocalEstoqueProps) {
    Object.assign(this, { id, descricao, active, createdAt, updatedAt, deletedAt })
  }
}
export class LocalEstoqueValidator extends ClassValidatorFields<LocalEstoqueProps> {
  validate (data: LocalEstoqueProps): boolean {
    return super.validate(new LocalEstoqueRules(data))
  }
}
export const LocalEstoqueValidatorFactory = (): LocalEstoqueValidator => (new LocalEstoqueValidator())
