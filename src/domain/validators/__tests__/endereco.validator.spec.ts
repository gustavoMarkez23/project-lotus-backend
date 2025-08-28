import { type EnderecoProps } from '@/domain/entities/module-common/pessoa/endereco.entity'
import { EnderecoRules, type EnderecoValidator, EnderecoValidatorFactory } from '@/domain/validators/endereco.validator'
import { faker } from '@faker-js/faker/.'

describe('EnderecoValidator', () => {
  let sut: EnderecoValidator
  let props: EnderecoProps

  beforeEach(() => {
    sut = EnderecoValidatorFactory()
    props = {
      logradouro: faker.location.street(),
      numero: faker.location.buildingNumber(),
      bairro: faker.location.secondaryAddress(),
      cidade: faker.location.city(),
      cep: faker.location.zipCode('########'),
      uf: faker.location.state({ abbreviated: true }),
      complemento: faker.location.direction(),
      isPrincipal: faker.datatype.boolean(),
      active: faker.datatype.boolean(),
      createdAt: faker.date.past(),
      updatedAt: faker.date.recent(),
      deletedAt: null
    }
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
        'cep should not be empty'
      ])
    })

    test('Should return error if cep has more than 8 chars', () => {
      const isValid = sut.validate({ ...props, cep: '123456789' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.cep).toStrictEqual([
        'cep must be shorter than or equal to 8 characters'
      ])
    })
  })

  describe('uf field', () => {
    test('Should return error if uf is not provided', () => {
      const isValid = sut.validate({ ...props, uf: '' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.uf).toStrictEqual([
        'uf should not be empty'
      ])
    })

    test('Should return error if uf is longer than 2 chars', () => {
      const isValid = sut.validate({ ...props, uf: 'ABC' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.uf).toStrictEqual([
        'uf must be shorter than or equal to 2 characters'
      ])
    })
  })

  describe('isPrincipal field', () => {
    test('Should return error if isPrincipal is not boolean', () => {
      const isValid = sut.validate({ ...props, isPrincipal: 'true' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.isPrincipal).toStrictEqual([
        'isPrincipal must be a boolean value'
      ])
    })
  })

  describe('date fields', () => {
    test('Should return error if createdAt is not a Date', () => {
      const isValid = sut.validate({ ...props, createdAt: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.createdAt).toStrictEqual([
        'createdAt must be a Date instance'
      ])
    })

    test('Should return error if updatedAt is not a Date', () => {
      const isValid = sut.validate({ ...props, updatedAt: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.updatedAt).toStrictEqual([
        'updatedAt must be a Date instance'
      ])
    })

    test('Should return error if deletedAt is not a Date', () => {
      const isValid = sut.validate({ ...props, deletedAt: 'invalid' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.deletedAt).toStrictEqual([
        'deletedAt must be a Date instance'
      ])
    })
  })

  test('Valid case for EnderecoValidator', () => {
    const isValid = sut.validate(props)
    expect(isValid).toBeTruthy()
    expect(sut.validatedData).toStrictEqual(new EnderecoRules(props))
  })
})
