import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { Telefone } from '@/domain/entities/module-common/pessoa/telefone'

describe('Telefone', () => {
  test('Should create a phne valid with 10 digits', () => {
    const telefone = new Telefone('1133224455')
    expect(telefone.value).toBe('1133224455')
    expect(telefone.ddd).toBe('11')
    expect(telefone.numero).toBe('33224455')
    expect(telefone.format()).toBe('(11) 3322-4455')
  })
  test('Should create a phone valir with 11 digits', () => {
    const telefone = new Telefone('(11) 98877-6655')
    expect(telefone.value).toBe('11988776655')
    expect(telefone.ddd).toBe('11')
    expect(telefone.numero).toBe('988776655')
    expect(telefone.format()).toBe('(11) 98877-6655')
  })
  test('Should throw error if number is less than 10 digits', () => {
    expect(() => new Telefone('12345')).toThrow(InvalidOperationError)
    expect(() => new Telefone('12345')).toThrow('Número de telefone inválido.')
  })
  test('Should throw error if number is more than 11 digits', () => {
    expect(() => new Telefone('119999999999')).toThrow(InvalidOperationError)
  })
  test('Should clean all non numeric caracters', () => {
    const telefone = new Telefone('(11) 9-8877.6655')
    expect(telefone.value).toBe('11988776655')
  })
  test('Should format correctly a phone number', () => {
    const telefone = new Telefone('1133224455')
    expect(telefone.format()).toBe('(11) 3322-4455')
  })
  test('Should format correctly a cell phone number', () => {
    const telefone = new Telefone('11988776655')
    expect(telefone.format()).toBe('(11) 98877-6655')
  })
})
