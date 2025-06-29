import { IsBoolean, IsDate, IsNotEmpty, IsNumber, IsOptional, IsPositive } from 'class-validator'
import { type EstoqueProps } from '@/domain/entities/module-estoque/estoque.entity'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'

export class EstoqueRules {
  @IsOptional()
  @IsNumber()
    id?: number | null

  @IsNumber()
  @IsNotEmpty()
    idProduto!: number

  @IsNumber()
  @IsNotEmpty()
    idLocalEstoque!: number

  @IsNumber()
  @IsNotEmpty()
  @IsPositive()
    quantidade!: number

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
    deletedAt?: Date | null

  constructor ({ id, idProduto, idLocalEstoque, quantidade, active, createdAt, updatedAt, deletedAt }: EstoqueProps) {
    Object.assign(this, { id, idProduto, idLocalEstoque, quantidade, active, createdAt, updatedAt, deletedAt })
  }
}

export class EstoqueValidator extends ClassValidatorFields<EstoqueProps> {
  validate (data: EstoqueProps): boolean {
    return super.validate(new EstoqueRules(data))
  }
}

export const EstoqueValidatorFactory = (): EstoqueValidator => new EstoqueValidator()
