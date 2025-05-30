import { faker } from '@faker-js/faker'
import { MarcaEntity, type MarcaProps } from '@/domain/entities/module-estoque/marca.entity'
import { mockMarcaProps } from '@/domain/mocks'

jest.mock('@/domain/validators/marca.validator')
describe('MarcaEntity', () => {
  let props: MarcaProps
  let sut: MarcaEntity
  beforeEach(() => {
    MarcaEntity.validate = jest.fn()
    props = mockMarcaProps({ deletedAt: faker.date.anytime(), updatedAt: faker.date.anytime() })
    sut = new MarcaEntity(props)
  })
  test('Constructor method', () => {
    expect(MarcaEntity.validate).toHaveBeenCalled()
    expect(sut.description).toEqual(props.description)
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.active).toEqual(props.active)
  })
  test('Should set createdAt and updatedAt to current date if not provided', () => {
    const mockPropsWithoutDates = { ...mockMarcaProps({}), createdAt: undefined, updatedAt: undefined }
    const sut = new MarcaEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })
  test('Getter of id field', () => {
    const props = { ...mockMarcaProps({}), id: faker.number.int() }
    const sut = new MarcaEntity(props)
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })
  test('Getter of id field should return null if not provided', () => {
    const sut = new MarcaEntity(mockMarcaProps({}))
    expect(sut.id).toBeNull()
  })
  test('Getter of description field', () => {
    expect(sut.description).toBeDefined()
    expect(sut.description).toEqual(props.description)
    expect(typeof sut.description).toEqual('string')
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
  test('Getter of deletedAt field', () => {
    const sut = new MarcaEntity({ ...mockMarcaProps({}), deletedAt: null as any })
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
    const sut = new MarcaEntity({ ...mockMarcaProps({}), active: null as any })
    expect(sut.active).toBeDefined()
    expect(typeof sut.active).toEqual('boolean')
    expect(sut.active).toEqual(true)
  })

  test('Should update the description and updatedAt values', () => {
    const initialUpdatedAt = sut.updatedAt
    sut.update('New Marca')

    expect(sut.description).toBe('New Marca')
    expect(sut.updatedAt).not.toBe(initialUpdatedAt)
  })

  test('Should activate the MarcaEntity', () => {
    sut.activate()

    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })

  test('Should inactivate the MarcaEntity', () => {
    sut.inactive()

    expect(sut.active).toBe(false)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
})
