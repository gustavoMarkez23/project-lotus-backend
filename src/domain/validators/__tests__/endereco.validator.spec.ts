import { type EnderecoProps } from '@/domain/entities/module-common/pessoa/endereco.entity'
import { mockEnderecoProps } from '@/domain/mocks'
import { EnderecoRules, type EnderecoValidator, EnderecoValidatorFactory } from '@/domain/validators/endereco.validator'

describe('EnderecoValidator', () => {
  let sut: EnderecoValidator
  let props: EnderecoProps

  beforeEach(() => {
    sut = EnderecoValidatorFactory()
    props = mockEnderecoProps({})
  })

  describe('logradouro field', () => {
    test('Should return error if logradouro is empty', () => {
      const isValid = sut.validate({ ...props, logradouro: '' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.logradouro).toStrictEqual([
        'logradouro should not be empty'
      ])
    })

    test('Should return error if logradouro is not string', () => {
      const isValid = sut.validate({ ...props, logradouro: 123 as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.logradouro).toStrictEqual([
        'logradouro must be a string',
        'logradouro must be shorter than or equal to 100 characters'
      ])
    })

    test('Should return error if logradouro is longer than 100 chars', () => {
      const isValid = sut.validate({ ...props, logradouro: 'a'.repeat(101) })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.logradouro).toStrictEqual([
        'logradouro must be shorter than or equal to 100 characters'
      ])
    })
  })

  describe('numero field', () => {
    test('Should return error if numero is empty', () => {
      const isValid = sut.validate({ ...props, numero: '' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.numero).toStrictEqual([
        'numero should not be empty'
      ])
    })

    test('Should return error if numero is longer than 10 chars', () => {
      const isValid = sut.validate({ ...props, numero: '12345678901' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.numero).toStrictEqual([
        'numero must be shorter than or equal to 10 characters'
      ])
    })
  })

  describe('cep field', () => {
    test('Should return error if cep is empty', () => {
      const isValid = sut.validate({ ...props, cep: '' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.cep).toStrictEqual([
        'CEP deve conter apenas números e ter 8 dígitos',
        'cep should not be empty'
      ])
    })

    test('Should return error if cep has more than 8 chars', () => {
      const isValid = sut.validate({ ...props, cep: '123456789' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.cep).toStrictEqual([
        'CEP deve conter apenas números e ter 8 dígitos',
        'cep must be shorter than or equal to 8 characters'
      ])
    })
  })

  describe('uf field', () => {
    test('Should return error if uf is not provided', () => {
      const isValid = sut.validate({ ...props, uf: null as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.uf).toStrictEqual([
        'uf should not be empty',
        'uf must be one of the following values: AC, AL, AP, AM, BA, CE, DF, ES, GO, MA, MT, MS, MG, PA, PB, PR, PE, PI, RJ, RN, RS, RO, RR, SC, SP, SE, TO'
      ])
    })

    test('Should return error if uf is longer than 2 chars', () => {
      const isValid = sut.validate({ ...props, uf: 'ABC' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.uf).toStrictEqual([
        'uf must be one of the following values: AC, AL, AP, AM, BA, CE, DF, ES, GO, MA, MT, MS, MG, PA, PB, PR, PE, PI, RJ, RN, RS, RO, RR, SC, SP, SE, TO'
      ])
    })
  })

  describe('main field', () => {
    test('Should return error if main is not boolean', () => {
      const isValid = sut.validate({ ...props, main: 'true' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.main).toStrictEqual([
        'main must be a boolean value'
      ])
    })
  })

  test('Valid case for EnderecoValidator', () => {
    const isValid = sut.validate(props)
    expect(isValid).toBeTruthy()
    expect(sut.validatedData).toStrictEqual(new EnderecoRules(props))
  })
})
