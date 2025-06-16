import { IsBoolean, IsDate, IsEnum, IsNotEmpty, IsNumber, IsOptional, Min, ValidateNested } from 'class-validator'
import { type CompraProps, MetodoPagamento, SituacaoCompra } from '@/domain/entities/module-estoque/compra.entity'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'
import { Type } from 'class-transformer'
import { CompraItemEntity } from '@/domain/entities/module-estoque/compra-item.entity'

export class CompraRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @IsNumber()
  @IsNotEmpty()
    idNaturezaOperacao!: number

  @IsDate()
  @Type(() => Date)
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

  @ValidateNested({ each: true })
  @Type(() => CompraItemEntity)
  @IsOptional()
    itens!: CompraItemEntity[]

  @IsOptional()
  @IsBoolean()
    active?: boolean

  @IsDate()
  @Type(() => Date)
  @IsOptional()
    createdAt?: Date

  @IsDate()
  @Type(() => Date)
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
