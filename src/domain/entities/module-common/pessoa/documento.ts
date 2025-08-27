import { TipoPessoa } from '@/domain/enums/tipo-pessoa.enum'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

export class Documento {
  readonly value: string
  readonly tipo: TipoPessoa

  constructor (cleaned: string) {
    if (!/^\d{11}$|^\d{14}$/.test(cleaned)) { throw new InvalidOperationError('Documento deve ter 11 (CPF) ou 14 (CNPJ) dígitos.') }

    this.value = cleaned
    this.tipo = cleaned.length === 11 ? TipoPessoa.FISICA : TipoPessoa.JURIDICA
  }

  static clean (raw: string): string {
    return raw.replace(/\D/g, '')
  }

  format (): string {
    if (this.tipo === TipoPessoa.FISICA) { return this.value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4') }

    return this.value.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, '$1.$2.$3/$4-$5')
  }
}
