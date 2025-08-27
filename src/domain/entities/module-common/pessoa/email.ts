import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'

export class Email {
  public readonly value: string
  constructor (email: string) {
    if (!Email.validate(email)) {
      throw new InvalidOperationError('Formato de e-mail inválido.')
    }
    this.value = email
  }

  private static validate (email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  toString (): string {
    return this.value
  }
}
