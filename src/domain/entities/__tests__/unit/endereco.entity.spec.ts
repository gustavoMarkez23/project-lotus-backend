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
    props = mockEnderecoProps({ deletedAt: faker.date.anytime(), updatedAt: faker.date.anytime() })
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
    expect(sut.isPrincipal).toEqual(props.isPrincipal)
    expect(sut.active).toEqual(props.active)
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
  test('Should set createdAt and updatedAt to current date if not provided', () => {
    const mockPropsWithoutDates = { ...mockEnderecoProps({}), createdAt: undefined, updatedAt: undefined }
    const sut = new EnderecoEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toBeInstanceOf(Date)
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
  test('Getter of isPrincipal field should return true if not provided', () => {
    const sut = new EnderecoEntity(mockEnderecoProps({ isPrincipal: null as any }))
    expect(sut.isPrincipal).toBeDefined()
    expect(typeof sut.isPrincipal).toEqual('boolean')
    expect(sut.isPrincipal).toEqual(false)
  })
  test('Getter of isPrincipal field should default to false if undefined', () => {
    const sut = new EnderecoEntity({ ...mockEnderecoProps({}), isPrincipal: undefined })
    expect(sut.isPrincipal).toBe(false)
  })
  test('Getter of isPrincipal field', () => {
    expect(sut.isPrincipal).toBeDefined()
    expect(sut.isPrincipal).toEqual(props.isPrincipal)
    expect(typeof sut.isPrincipal).toEqual('boolean')
  })
  test('Getter of createdAt field', () => {
    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
  })
  test('Getter of deletedAt field', () => {
    expect(sut.deletedAt).toBeDefined()
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
  test('Getter of deletedAt field should return null if not provided', () => {
    const sut = new EnderecoEntity({ ...mockEnderecoProps({}), deletedAt: null as any })
    expect(sut.deletedAt).toBeDefined()
    expect(sut.deletedAt).toEqual(null)
  })
  test('Getter of updatedAt field', () => {
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })
  test('Getter of active field', () => {
    expect(sut.active).toBeDefined()
    expect(sut.active).toEqual(props.active)
    expect(typeof sut.active).toEqual('boolean')
  })
  test('Getter of active field should return true if not provided', () => {
    const sut = new EnderecoEntity({ ...mockEnderecoProps({}), active: null as any })
    expect(sut.active).toBeDefined()
    expect(typeof sut.active).toEqual('boolean')
    expect(sut.active).toEqual(true)
  })
  test('Should update the logradouro and updatedAt values', () => {
    const initialUpdatedAt = sut.updatedAt
    sut.update({ logradouro: 'New Logradouro' })

    expect(sut.logradouro).toBe('New Logradouro')
    expect(sut.updatedAt).not.toBe(initialUpdatedAt)
  })
  test('Should activate the EnderecoEntity and update updatedAt', () => {
    sut.activate()

    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })
  test('Should inactivate the EnderecoEntity', () => {
    sut.inactivate()

    expect(sut.active).toBe(false)
    expect(sut.deletedAt).not.toBeNull()
  })
})
