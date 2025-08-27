import { TipoPessoa } from '@/domain/enums/tipo-pessoa.enum'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { Documento } from '@/domain/entities/module-common/pessoa/documento'

describe('Documento (Value Object)', () => {
  describe('clean', () => {
    test('Should remove non-numeric caracters', () => {
      const raw = '123.456.789-09'
      expect(Documento.clean(raw)).toBe('12345678909')
    })
  })
  describe('constructor', () => {
    test('deve criar um CPF válido', () => {
      const doc = new Documento('12345678909')
      expect(doc.value).toBe('12345678909')
      expect(doc.tipo).toBe(TipoPessoa.FISICA)
    })

    test('Should create a valid CNPJ', () => {
      const doc = new Documento('12345678000195')
      expect(doc.value).toBe('12345678000195')
      expect(doc.tipo).toBe(TipoPessoa.JURIDICA)
    })

    test('Should throw error if doc was less than 11 digits', () => {
      expect(() => new Documento('123')).toThrow(InvalidOperationError)
    })

    test('Should throw error if cod was 12 digits', () => {
      expect(() => new Documento('123456789012')).toThrow(InvalidOperationError)
    })

    test('Should throw error if cod has non-numeric digits', () => {
      expect(() => new Documento('12345abcde6')).toThrow(InvalidOperationError)
    })
  })

  describe('format', () => {
    test('Should format correctly CPF', () => {
      const doc = new Documento('12345678909')
      expect(doc.format()).toBe('123.456.789-09')
    })

    test('Should format correctly CNPJ', () => {
      const doc = new Documento('12345678000195')
      expect(doc.format()).toBe('12.345.678/0001-95')
    })
  })
})
