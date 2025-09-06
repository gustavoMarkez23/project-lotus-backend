import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Matches, MaxLength } from 'class-validator'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'
import { type EnderecoProps } from '@/domain/entities/module-common/pessoa/endereco.entity'
import { UfEnum } from '@/domain/enums/uf.enum'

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
  @Matches(/^\d{8}$/, { message: 'CEP deve conter apenas números e ter 8 dígitos' })
    cep!: string

  @IsEnum(UfEnum)
  @IsNotEmpty()
    uf!: UfEnum

  @MaxLength(100)
  @IsString()
  @IsOptional()
    complemento?: string

  @IsNotEmpty()
  @IsBoolean()
    main!: boolean

  constructor ({ id, logradouro, bairro, cep, cidade, numero, uf, complemento, main }: EnderecoProps) {
    Object.assign(this, { id, logradouro, numero, bairro, cidade, cep, uf, complemento, main })
  }
}
export class EnderecoValidator extends ClassValidatorFields<EnderecoProps> {
  validate (data: EnderecoProps): boolean {
    return super.validate(new EnderecoRules(data))
  }
}
export const EnderecoValidatorFactory = (): EnderecoValidator => (new EnderecoValidator())
