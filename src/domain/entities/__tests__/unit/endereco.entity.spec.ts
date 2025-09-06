import { EnderecoEntity, type EnderecoProps } from '@/domain/entities/module-common/pessoa/endereco.entity'
import { mockEnderecoProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'

jest.mock('@/domain/validators/endereco.validator')
describe('EnderecoEntity', () => {
  let props: EnderecoProps
  let sut: EnderecoEntity
  beforeEach(() => {
    jest.resetAllMocks()
    EnderecoEntity.validate = jest.fn()
    props = mockEnderecoProps({})
    sut = new EnderecoEntity(props)
  })
  test('Constructor method', () => {
    expect(EnderecoEntity.validate).toHaveBeenCalled()
    expect(sut.logradouro).toEqual(props.logradouro)
    expect(sut.numero).toEqual(props.numero)
    expect(sut.bairro).toEqual(props.bairro)
    expect(sut.cidade).toEqual(props.cidade)
    expect(sut.uf).toEqual(props.uf)
    expect(sut.cep).toEqual(props.cep)
    expect(sut.complemento).toEqual(props.complemento)
    expect(sut.main).toEqual(props.main)
  })
  test('Getter of id field', () => {
    const props = { ...mockEnderecoProps({}), id: faker.number.int() }
    const sut = new EnderecoEntity(props)
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })
  test('Getter of id field should return null if not provided', () => {
    const sut = new EnderecoEntity(mockEnderecoProps({}))
    expect(sut.id).toBeNull()
  })
  test('Getter of logradouro field', () => {
    expect(sut.logradouro).toEqual(props.logradouro)
    expect(typeof sut.logradouro).toBe('string')
  })

  test('Getter of numero field', () => {
    expect(sut.numero).toEqual(props.numero)
    expect(typeof sut.numero).toBe('string')
  })

  test('Getter of bairro field', () => {
    expect(sut.bairro).toEqual(props.bairro)
    expect(typeof sut.bairro).toBe('string')
  })

  test('Getter of cidade field', () => {
    expect(sut.cidade).toEqual(props.cidade)
    expect(typeof sut.cidade).toBe('string')
  })

  test('Getter of uf field', () => {
    expect(sut.uf).toEqual(props.uf)
    expect(typeof sut.uf).toBe('string')
  })
  test('Getter of cep field', () => {
    expect(sut.cep).toEqual(props.cep)
    expect(typeof sut.cep).toBe('string')
  })
  test('Getter of complemento field should return string if provided', () => {
    expect(sut.complemento).not.toBeNull()
    expect(sut.complemento).toEqual(props.complemento)
  })
  test('Getter of complemento field should return null if not provided', () => {
    const props = mockEnderecoProps({})
    props.complemento = null
    const sut = new EnderecoEntity(props)
    expect(sut.complemento).toBeNull()
  })
  test('Getter of main field should return true if not provided', () => {
    const sut = new EnderecoEntity(mockEnderecoProps({ main: null as any }))
    expect(sut.main).toBeDefined()
    expect(typeof sut.main).toEqual('boolean')
    expect(sut.main).toEqual(false)
  })
  test('Getter of main field should default to false if undefined', () => {
    const sut = new EnderecoEntity({ ...mockEnderecoProps({}), main: undefined })
    expect(sut.main).toBe(false)
  })
  test('Getter of main field', () => {
    expect(sut.main).toBeDefined()
    expect(sut.main).toEqual(props.main)
    expect(typeof sut.main).toEqual('boolean')
  })
})
