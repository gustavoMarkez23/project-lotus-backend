import { faker } from '@faker-js/faker'
import { mockLocalEstoqueProps } from '@/domain/mocks'
import { LocalEstoqueEntity, type LocalEstoqueProps } from '@/domain/entities/module-estoque/local-estoque.entity'

jest.mock('@/domain/validators/local-estoque.validator')
describe('LocalEstoqueEntity', () => {
  let props: LocalEstoqueProps
  let sut: LocalEstoqueEntity
  beforeEach(() => {
    LocalEstoqueEntity.validate = jest.fn()
    props = mockLocalEstoqueProps({ deletedAt: faker.date.anytime(), updatedAt: faker.date.anytime() })
    sut = new LocalEstoqueEntity(props)
  })
  test('Constructor method', () => {
    expect(LocalEstoqueEntity.validate).toHaveBeenCalled()
    expect(sut.descricao).toEqual(props.descricao)
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.active).toEqual(props.active)
  })
  test('Should set createdAt and updatedAt to current date if not provided', () => {
    const mockPropsWithoutDates = { ...mockLocalEstoqueProps({}), createdAt: undefined, updatedAt: undefined }
    const sut = new LocalEstoqueEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })
  test('Getter of id field', () => {
    const props = { ...mockLocalEstoqueProps({}), id: faker.number.int() }
    const sut = new LocalEstoqueEntity(props)
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })
  test('Getter of id field should return null if not provided', () => {
    const sut = new LocalEstoqueEntity(mockLocalEstoqueProps({}))
    expect(sut.id).toBeNull()
  })
  test('Getter of descricao field', () => {
    expect(sut.descricao).toBeDefined()
    expect(sut.descricao).toEqual(props.descricao)
    expect(typeof sut.descricao).toEqual('string')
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
    const sut = new LocalEstoqueEntity({ ...mockLocalEstoqueProps({}), deletedAt: null as any })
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
    const sut = new LocalEstoqueEntity({ ...mockLocalEstoqueProps({}), active: null as any })
    expect(sut.active).toBeDefined()
    expect(typeof sut.active).toEqual('boolean')
    expect(sut.active).toEqual(true)
  })

  test('Should update the descricao and updatedAt values', () => {
    const initialUpdatedAt = sut.updatedAt
    sut.update('New LocalEstoque')

    expect(sut.descricao).toBe('New LocalEstoque')
    expect(sut.updatedAt).not.toBe(initialUpdatedAt)
  })

  test('Should activate the LocalEstoqueEntity', () => {
    sut.activate()

    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })

  test('Should inactive the LocalEstoqueEntity', () => {
    sut.inactivate()

    expect(sut.active).toBe(false)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
})
