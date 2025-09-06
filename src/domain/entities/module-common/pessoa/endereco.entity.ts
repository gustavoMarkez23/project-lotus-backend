import { Entity } from '@/domain/entities/module-common/entity'
import { type UfEnum } from '@/domain/enums/uf.enum'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { EnderecoValidatorFactory } from '@/domain/validators/endereco.validator'

export type EnderecoProps = {
  id?: number | null
  logradouro: string
  numero: string
  bairro: string
  cidade: string
  uf: UfEnum
  cep: string
  complemento?: string | null
  main?: boolean
}
export type EnderecoUpdateProps = Partial<Omit<EnderecoProps, 'id'>>

export class EnderecoEntity extends Entity<EnderecoProps> {
  constructor (protected readonly props: EnderecoProps) {
    super(props)
    this.props.main = this.props.main ?? false
    EnderecoEntity.validate(props)
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get logradouro (): string {
    return this.props.logradouro
  }

  get numero (): string {
    return this.props.numero
  }

  get bairro (): string {
    return this.props.bairro
  }

  get cidade (): string {
    return this.props.cidade
  }

  get uf (): string {
    return this.props.uf
  }

  get cep (): string {
    return this.props.cep
  }

  get complemento (): string | null {
    return this.props.complemento ?? null
  }

  get main (): boolean {
    return this.props.main!
  }

  static validate (props: EnderecoProps): void {
    const validator = EnderecoValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}
