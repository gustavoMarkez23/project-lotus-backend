import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

export class Telefone {
  public readonly value: string
  constructor (numero: string) {
    const cleaned = Telefone.clean(numero)
    if (!Telefone.validate(cleaned)) { throw new InvalidOperationError('Número de telefone inválido.') }

    this.value = cleaned
  }

  private static clean (numero: string): string {
    return numero.replace(/\D/g, '')
  }

  private static validate (numero: string): boolean {
    return numero.length >= 10 && numero.length <= 11
  }

  get ddd (): string {
    return this.value.substring(0, 2)
  }

  get numero (): string {
    return this.value.substring(2)
  }

  format (): string {
    if (this.value.length === 11) {
      return this.value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
    }
    return this.value.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
  }
}
