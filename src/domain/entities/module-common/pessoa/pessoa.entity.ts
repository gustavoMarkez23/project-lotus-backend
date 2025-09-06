import { type TipoContribuinteICMS } from '@/domain/enums/tipo-contribuinte-icms.enum'
import { type TipoPessoa } from '@/domain/enums/tipo-pessoa.enum'
import { type EnderecoEntity } from '@/domain/entities/module-common/pessoa/endereco.entity'
import { type Documento } from '@/domain/entities/module-common/pessoa/documento'
import { type Email } from '@/domain/entities/module-common/pessoa/email'
import { type Telefone } from '@/domain/entities/module-common/pessoa/telefone'
import { Entity } from '@/domain/entities/module-common/entity'

export type PessoaProps = {
  id?: number | null
  nome: string
  razaoSocial?: string | null
  documento: Documento
  email: Email | null
  tipoContribuinteICMS: TipoContribuinteICMS
  telefones?: Telefone[]
  enderecos?: EnderecoEntity[]

  active?: boolean
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
}

export class PessoaEntity extends Entity<PessoaProps> {
  constructor (protected readonly props: PessoaProps) {
    super(props)
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
    this.props.active = this.props.active ?? true
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get nome (): string {
    return this.props.nome
  }

  get razaoSocial (): string | null {
    return this.props.razaoSocial ?? null
  }

  get documento (): string {
    return this.props.documento.format()
  }

  get tipoPessoa (): TipoPessoa {
    return this.props.documento.tipo
  }

  get email (): string | null {
    return this.props.email ? this.props.email.toString() : null
  }

  get tipoContribuinteICMS (): TipoContribuinteICMS {
    return this.props.tipoContribuinteICMS
  }

  get telefones (): Telefone[] {
    return this.props.telefones ?? []
  }

  get enderecos (): EnderecoEntity[] {
    return this.props.enderecos ?? []
  }

  get createdAt (): Date {
    return this.props.createdAt!
  }

  get updatedAt (): Date {
    return this.props.updatedAt!
  }

  private set deletedAt (value: Date | null) {
    this.props.deletedAt = value
  }

  get deletedAt (): Date | null {
    return this.props.deletedAt ?? null
  }

  private set active (value: boolean) {
    this.props.active = value
  }

  get active (): boolean {
    return this.props.active!
  }
}
