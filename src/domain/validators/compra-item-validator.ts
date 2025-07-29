import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { IsDate, IsNotEmpty, IsNumber, IsOptional, IsPositive } from 'class-validator'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'

export class CompraItemRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @IsNotEmpty()
  @IsNumber()
    idProduto!: number

  @IsNumber()
  @IsPositive({ message: 'quantidade deve ser no mínimo 1' })
    quantidade!: number

  @IsNumber()
  @IsPositive({ message: 'valorUnitario não pode ser negativo' })
    valorUnitario!: number

  @IsDate()
  @IsOptional()
    createdAt?: Date

  @IsDate()
  @IsOptional()
    updatedAt?: Date

  @IsDate()
  @IsOptional()
    deletedAt?: Date | null

  constructor (props: CompraItemProps) {
    Object.assign(this, props)
  }
}

export class CompraItemValidator extends ClassValidatorFields<CompraItemProps> {
  validate (data: CompraItemProps): boolean {
    return super.validate(new CompraItemRules(data))
  }
}

export const CompraItemValidatorFactory = (): CompraItemValidator => {
  return new CompraItemValidator()
}
