import { type CompraItemProps } from '@/domain/entities/module-estoque/compra-item.entity'
import { IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'

export class CompraItemRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @IsNotEmpty()
  @IsNumber()
    idProduto!: number

  @IsNumber()
  @Min(1, { message: 'quantidade deve ser no mínimo 1' })
    quantidade!: number

  @IsNumber()
  @Min(0, { message: 'valorUnitario não pode ser negativo' })
    valorUnitario!: number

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
