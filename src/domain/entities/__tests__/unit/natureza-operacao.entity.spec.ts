import { faker } from '@faker-js/faker'
import { NaturezaOperacaoEntity, type NaturezaOperacaoProps } from '@/domain/entities/module-common/natureza-operacao.entity'
import { mockNaturezaOperacaoProps } from '@/domain/mocks'

jest.mock('@/domain/validators/natureza-operacao.validator')

describe('NaturezaOperacaoEntity', () => {
  let props: NaturezaOperacaoProps
  let sut: NaturezaOperacaoEntity

  beforeEach(() => {
    NaturezaOperacaoEntity.validate = jest.fn()
    props = mockNaturezaOperacaoProps({ deletedAt: faker.date.anytime(), updatedAt: faker.date.anytime() })
    sut = new NaturezaOperacaoEntity(props)
  })

  test('Constructor method', () => {
    expect(NaturezaOperacaoEntity.validate).toHaveBeenCalled()
    expect(sut.descricao).toEqual(props.descricao)
    expect(sut.cfop).toEqual(props.cfop)
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.active).toEqual(props.active)
  })

  test('Should set createdAt and updatedAt to current date if not provided', () => {
    const mockPropsWithoutDates = { ...mockNaturezaOperacaoProps({}), createdAt: undefined, updatedAt: undefined }
    const sut = new NaturezaOperacaoEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })

  test('Getter of id field', () => {
    const props = { ...mockNaturezaOperacaoProps({}), id: faker.number.int() }
    const sut = new NaturezaOperacaoEntity(props)
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })

  test('Getter of id field should return null if not provided', () => {
    const sut = new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({}))
    expect(sut.id).toBeNull()
  })

  test('Getter of descricao field', () => {
    expect(sut.descricao).toBeDefined()
    expect(sut.descricao).toEqual(props.descricao)
    expect(typeof sut.descricao).toEqual('string')
  })

  test('Getter of valorVendaVista field', () => {
    expect(sut.cfop).toBeDefined()
    expect(sut.cfop).toEqual(props.cfop)
    expect(typeof sut.cfop).toEqual('string')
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
    const sut = new NaturezaOperacaoEntity({ ...mockNaturezaOperacaoProps({}), deletedAt: null })
    expect(sut.deletedAt).toBeNull()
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
    const sut = new NaturezaOperacaoEntity({ ...mockNaturezaOperacaoProps({}), active: null as any })
    expect(sut.active).toBeDefined()
    expect(sut.active).toEqual(true)
  })

  test('Should update the descricao and updatedAt values', () => {
    const initialUpdatedAt = sut.updatedAt
    sut.update({ descricao: 'New Produto' })

    expect(sut.descricao).toBe('New Produto')
    expect(sut.updatedAt).not.toBe(initialUpdatedAt)
  })

  test('Should activate the NaturezaOperacaoEntity', () => {
    sut.activate()

    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })

  test('Should inactivate the NaturezaOperacaoEntity', () => {
    sut.inactivate()

    expect(sut.active).toBe(false)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
})
