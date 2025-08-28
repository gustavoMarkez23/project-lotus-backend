import { IsBoolean, IsDate, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'
import { type EnderecoProps } from '@/domain/entities/module-common/pessoa/endereco.entity'

export class EnderecoRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @MaxLength(100)
  @IsString()
  @IsNotEmpty()
    logradouro!: string

  @MaxLength(10)
  @IsString()
  @IsNotEmpty()
    numero!: string

  @MaxLength(100)
  @IsString()
  @IsNotEmpty()
    bairro!: string

  @MaxLength(100)
  @IsString()
  @IsNotEmpty()
    cidade!: string

  @MaxLength(8)
  @IsString()
  @IsNotEmpty()
    cep!: string

  @MaxLength(2)
  @IsString()
  @IsNotEmpty()
    uf!: string

  @MaxLength(100)
  @IsString()
  @IsOptional()
    complemento?: string

  @IsNotEmpty()
  @IsBoolean()
    isPrincipal!: boolean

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

  constructor ({ id, logradouro, bairro, cep, cidade, numero, uf, complemento, isPrincipal, active, createdAt, deletedAt, updatedAt }: EnderecoProps) {
    Object.assign(this, { id, logradouro, numero, bairro, cidade, cep, uf, complemento, isPrincipal, active, createdAt, updatedAt, deletedAt })
  }
}
export class EnderecoValidator extends ClassValidatorFields<EnderecoProps> {
  validate (data: EnderecoProps): boolean {
    return super.validate(new EnderecoRules(data))
  }
}
export const EnderecoValidatorFactory = (): EnderecoValidator => (new EnderecoValidator())
