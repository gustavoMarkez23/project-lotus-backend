import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { Email } from '@/domain/entities/module-common/pessoa/email'

describe('Email Value Object', () => {
  test('deve criar um email válido', () => {
    const email = new Email('teste@exemplo.com')
    expect(email.value).toBe('teste@exemplo.com')
    expect(email.toString()).toBe('teste@exemplo.com')
  })
  test('deve lançar erro ao criar um email inválido', () => {
    expect(() => new Email('invalido')).toThrow(InvalidOperationError)
    expect(() => new Email('invalido')).toThrow('Formato de e-mail inválido.')
  })
  test('deve lançar erro com email vazio', () => {
    expect(() => new Email('')).toThrow(InvalidOperationError)
  })
})
