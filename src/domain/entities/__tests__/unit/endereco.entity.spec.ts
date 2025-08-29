import { EnderecoEntity, type EnderecoProps } from '@/domain/entities/module-common/pessoa/endereco.entity'
import { mockEnderecoProps } from '@/domain/mocks'
import { faker } from '@faker-js/faker'

jest.mock('@/domain/validators/endereco.validator')
describe('EnderecoEntity', () => {
  let props: EnderecoProps
  let sut: EnderecoEntity
  beforeEach(() => {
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
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
  test('Should set defaults if not provided', () => {
    const mockPropsWithoutDates = { ...mockEnderecoProps({}), createdAt: undefined, updatedAt: undefined, active: undefined, isPrincipal: undefined }
    const sut = new EnderecoEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.updatedAt).toBeDefined()
    expect(sut.active).toBe(true)
    expect(sut.isPrincipal).toBe(false)
  })

  test('Getter of id field', () => {
    const props = { ...mockEnderecoProps({}), id: faker.number.int() }
    const sut = new EnderecoEntity(props)
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })

  test('Getter of id field should return null if not provided', () => {
    const sut = new EnderecoEntity(mockEnderecoProps({ id: null }))
    expect(sut.id).toBeNull()
  })

  test('Getter of complemento field should return null if not provided', () => {
    const props = mockEnderecoProps({ complemento: null })
    props.complemento = null
    const sut = new EnderecoEntity(props)
    expect(sut.complemento).toBeNull()
  })

  test('Should activate the EnderecoEntity', () => {
    sut.activate()
    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })

  test('Should inactivate the EnderecoEntity', () => {
    sut.inactivate()
    expect(sut.active).toBe(false)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
})
