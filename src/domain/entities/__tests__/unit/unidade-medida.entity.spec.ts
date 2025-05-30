import { faker } from '@faker-js/faker'
import { UnidadeMedidaEntity, type UnidadeMedidaProps } from '@/domain/entities/module-estoque/unidade-medida.entity'
import { mockUnidadeMedidaProps } from '@/domain/mocks'

describe('UnidadeMedidaEntity', () => {
  let props: UnidadeMedidaProps
  let sut: UnidadeMedidaEntity
  beforeEach(() => {
    UnidadeMedidaEntity.validate = jest.fn()
    props = mockUnidadeMedidaProps({ deletedAt: faker.date.anytime(), updatedAt: faker.date.anytime() })
    sut = new UnidadeMedidaEntity(props)
  })
  test('Constructor method', () => {
    expect(UnidadeMedidaEntity.validate).toHaveBeenCalled()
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
    const mockPropsWithoutDates = { ...mockUnidadeMedidaProps({}), createdAt: undefined, updatedAt: undefined }
    const sut = new UnidadeMedidaEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })
  test('Getter of unidade field', () => {
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('string')
  })
  test('Getter of id field should return null if not provided', () => {
    const sut = new UnidadeMedidaEntity({ ...mockUnidadeMedidaProps({}), id: null })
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
    const sut = new UnidadeMedidaEntity({ ...mockUnidadeMedidaProps({}), deletedAt: null as any })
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
    const sut = new UnidadeMedidaEntity({ ...mockUnidadeMedidaProps({}), active: null as any })
    expect(sut.active).toBeDefined()
    expect(typeof sut.active).toEqual('boolean')
    expect(sut.active).toEqual(true)
  })
  test('Should update the description and updatedAt values', () => {
    const initialUpdatedAt = sut.updatedAt
    const id = 'NU'
    const description = 'New UnidadeMedida'
    sut.update({
      description,
      id
    })

    expect(sut.id).toBe(id)
    expect(sut.description).toBe(description)
    expect(sut.updatedAt).not.toBe(initialUpdatedAt)
  })
  test('Should activate the UnidadeMedidaEntity', () => {
    sut.activate()

    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })

  test('Should inactivate the UnidadeMedidaEntity', () => {
    sut.inactive()

    expect(sut.active).toBe(false)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
})
