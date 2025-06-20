import { LocalEstoqueRules, type LocalEstoqueValidator, LocalEstoqueValidatorFactory } from '@/domain/validators/local-estoque.validator'
import { type LocalEstoqueProps } from '@/domain/entities/module-estoque/local-estoque.entity'
import { mockLocalEstoqueProps } from '@/domain/mocks'

describe('LocalEstoqueValidator', () => {
  let sut: LocalEstoqueValidator
  let props: LocalEstoqueProps
  beforeEach(() => {
    sut = LocalEstoqueValidatorFactory()
    props = mockLocalEstoqueProps({})
  })
  describe('descricao field', () => {
    test('Should return error if no descricao provided', () => {
      const isValid = sut.validate({ descricao: '' })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.descricao).toStrictEqual([
        'descricao should not be empty'
      ])
    })
    test('Should return error if descricao is not string', () => {
      const isValid = sut.validate({ ...props, descricao: 10 as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.descricao).toStrictEqual([
        'descricao must be a string',
        'descricao must be shorter than or equal to 30 characters'
      ])
    })
    test('Should return error if descricao is more than 30 caracterer', () => {
      const isValid = sut.validate({ ...props, descricao: 'a'.repeat(31) })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.descricao).toStrictEqual([
        'descricao must be shorter than or equal to 30 characters'
      ])
    })
  })
  describe('active field', () => {
    test('Should return error if active is not boolean', () => {
      const isValid = sut.validate({ ...props, active: 10 as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.active).toStrictEqual([
        'active must be a boolean value'
      ])
    })
  })
  describe('createdAt field', () => {
    test('Should return error if createdAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, createdAt: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.createdAt).toStrictEqual([
        'createdAt must be a Date instance'
      ])
    })
  })
  describe('updatedAt field', () => {
    test('Should return error if updatedAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, updatedAt: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.updatedAt).toStrictEqual([
        'updatedAt must be a Date instance'
      ])
    })
  })
  describe('deletedAt field', () => {
    test('Should return error if deletedAt is not valid Date', () => {
      const isValid = sut.validate({ ...props, deletedAt: 'invalid-date' as any })
      expect(isValid).toBeFalsy()
      expect(sut.errors?.deletedAt).toStrictEqual([
        'deletedAt must be a Date instance'
      ])
    })
  })
  test('Valid case for local estoque ValidatorClass', () => {
    const isValid = sut.validate(props)
    expect(isValid).toBeTruthy()
    expect(sut.validatedData).toStrictEqual(new LocalEstoqueRules(props))
  })
})
