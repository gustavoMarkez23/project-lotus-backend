import { IsBoolean, IsDate, IsEnum, IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator'
import { Type } from 'class-transformer'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'
import { type CompraProps } from '@/domain/entities/module-estoque/compra.entity'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'

export class CompraRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @IsNumber()
  @IsNotEmpty()
    idNaturezaOperacao!: number

  @IsDate()
  @IsNotEmpty()
    dataCompra!: Date

  @IsEnum(SituacaoCompra)
  @IsNotEmpty()
    situacao!: SituacaoCompra

  @IsEnum(MetodoPagamento)
  @IsNotEmpty()
    metodoPagamento!: MetodoPagamento

  @IsNumber()
  @Min(0)
  @IsOptional()
    valorDesconto!: number

  @IsNumber()
  @Min(0)
  @IsOptional()
    valorFrete!: number

  @IsNumber()
  @Min(0)
  @IsOptional()
    valorOutrasDespesas!: number

  @Type(() => CompraItemEntity)
  @IsOptional()
    itens!: CompraItemEntity[]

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
  @Type(() => Date)
  @IsOptional()
    deletedAt?: Date | null

  constructor (props: CompraProps) {
    Object.assign(this, { ...props })
  }
}

export class CompraValidator extends ClassValidatorFields<CompraProps> {
  validate (data: CompraProps): boolean {
    return super.validate(new CompraRules(data))
  }
}

export const CompraValidatorFactory = (): CompraValidator => (new CompraValidator())
