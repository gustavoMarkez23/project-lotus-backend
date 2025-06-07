import { IsBoolean, IsDate, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString, MaxLength, Min } from 'class-validator'
import { GrupoEntity } from '@/domain/entities/module-estoque/grupo.entity'
import { MarcaEntity } from '@/domain/entities/module-estoque/marca.entity'
import { type ProdutoProps } from '@/domain/entities/module-common/produto.entity'
import { ClassValidatorFields } from '@/domain/validators/class-validator-fields'

export class ProdutoRules {
  @IsOptional()
  @IsNumber()
    id?: number

  @MaxLength(30)
  @IsString()
  @IsNotEmpty()
    descricao!: string

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
    valorVendaVista!: number

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
    valorVendaPrazo!: number

  @MaxLength(20)
  @IsString()
  @IsNotEmpty()
    codigoBarra!: string

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
    valorCusto!: number

  @IsNumber()
  @IsNotEmpty()
  @Min(0)
    margemLucro!: number

  @IsNumber()
  @IsNotEmpty()
    idGrupo!: number

  @IsNumber()
  @IsNotEmpty()
    idMarca!: number

  @IsString()
  @IsNotEmpty()
    idUnidadeMedida!: string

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

  @IsOptional()
  @IsObject()
  @IsNotEmpty()
    grupo?: GrupoEntity

  @IsOptional()
  @IsObject()
  @IsNotEmpty()
    marca?: MarcaEntity

  constructor (props: ProdutoProps) {
    Object.assign(this, { ...props })
  }
}

export class ProdutoValidator extends ClassValidatorFields<ProdutoProps> {
  validate (data: ProdutoProps): boolean {
    return super.validate(new ProdutoRules(data))
  }
}
export const ProdutoValidatorFactory = (): ProdutoValidator => (new ProdutoValidator())
