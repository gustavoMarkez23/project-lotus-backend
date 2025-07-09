import { faker } from '@faker-js/faker'
import { mockProdutoProps } from '@/domain/mocks/mocks-produto'
import { ProdutoEntity, type ProdutoProps } from '@/domain/entities/module-common/produto.entity'

jest.mock('@/domain/validators/produto.validator')

describe('ProdutoEntity', () => {
  let props: ProdutoProps
  let sut: ProdutoEntity

  beforeEach(() => {
    ProdutoEntity.validate = jest.fn()
    props = mockProdutoProps({ deletedAt: faker.date.anytime(), updatedAt: faker.date.anytime() })
    sut = new ProdutoEntity(props)
  })

  test('Constructor method', () => {
    expect(ProdutoEntity.validate).toHaveBeenCalled()
    expect(sut.descricao).toEqual(props.descricao)
    expect(sut.valorVendaVista).toEqual(props.valorVendaVista)
    expect(sut.valorVendaPrazo).toEqual(props.valorVendaPrazo)
    expect(sut.codigoBarra).toEqual(props.codigoBarra)
    expect(sut.valorCusto).toEqual(props.valorCusto)
    expect(sut.margemLucro).toEqual(props.margemLucro)
    expect(sut.idGrupo).toEqual(props.idGrupo)
    expect(sut.idMarca).toEqual(props.idMarca)
    expect(sut.idUnidadeMedida).toEqual(props.idUnidadeMedida)
    expect(sut.createdAt).toEqual(props.createdAt)
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.deletedAt).toEqual(props.deletedAt)
    expect(sut.deletedAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toEqual(props.updatedAt)
    expect(sut.updatedAt).toBeInstanceOf(Date)
    expect(sut.active).toEqual(props.active)
  })

  test('Should set createdAt and updatedAt to current date if not provided', () => {
    const mockPropsWithoutDates = { ...mockProdutoProps({}), createdAt: undefined, updatedAt: undefined }
    const sut = new ProdutoEntity(mockPropsWithoutDates)

    expect(sut.createdAt).toBeDefined()
    expect(sut.createdAt).toBeInstanceOf(Date)
    expect(sut.updatedAt).toBeDefined()
    expect(sut.updatedAt).toBeInstanceOf(Date)
  })

  test('Getter of id field', () => {
    const props = { ...mockProdutoProps({}), id: faker.number.int() }
    const sut = new ProdutoEntity(props)
    expect(sut.id).toBeDefined()
    expect(sut.id).toEqual(props.id)
    expect(typeof sut.id).toEqual('number')
  })

  test('Getter of id field should return null if not provided', () => {
    const sut = new ProdutoEntity(mockProdutoProps({}))
    expect(sut.id).toBeNull()
  })

  test('Getter of descricao field', () => {
    expect(sut.descricao).toBeDefined()
    expect(sut.descricao).toEqual(props.descricao)
    expect(typeof sut.descricao).toEqual('string')
  })

  test('Getter of valorVendaVista field', () => {
    expect(sut.valorVendaVista).toBeDefined()
    expect(sut.valorVendaVista).toEqual(props.valorVendaVista)
    expect(typeof sut.valorVendaVista).toEqual('number')
  })

  test('Getter of valorVendaPrazo field', () => {
    expect(sut.valorVendaPrazo).toBeDefined()
    expect(sut.valorVendaPrazo).toEqual(props.valorVendaPrazo)
    expect(typeof sut.valorVendaPrazo).toEqual('number')
  })

  test('Getter of codigoBarra field', () => {
    expect(sut.codigoBarra).toBeDefined()
    expect(sut.codigoBarra).toEqual(props.codigoBarra)
    expect(typeof sut.codigoBarra).toEqual('string')
  })

  test('Getter of valorCusto field', () => {
    expect(sut.valorCusto).toBeDefined()
    expect(sut.valorCusto).toEqual(props.valorCusto)
    expect(typeof sut.valorCusto).toEqual('number')
  })

  test('Getter of margemLucro field', () => {
    expect(sut.margemLucro).toBeDefined()
    expect(sut.margemLucro).toEqual(props.margemLucro)
    expect(typeof sut.margemLucro).toEqual('number')
  })

  test('Getter of codigoBarra field', () => {
    expect(sut.codigoBarra).toBeDefined()
    expect(sut.codigoBarra).toEqual(props.codigoBarra)
    expect(typeof sut.codigoBarra).toEqual('string')
  })

  test('Getter of idGrupo field', () => {
    expect(sut.idGrupo).toBeDefined()
    expect(sut.idGrupo).toEqual(props.idGrupo)
    expect(typeof sut.idGrupo).toEqual('number')
  })

  test('Getter of idMarca field', () => {
    expect(sut.idMarca).toBeDefined()
    expect(sut.idMarca).toEqual(props.idMarca)
    expect(typeof sut.idMarca).toEqual('number')
  })

  test('Getter of idUnidadeMedida field', () => {
    expect(sut.idUnidadeMedida).toBeDefined()
    expect(sut.idUnidadeMedida).toEqual(props.idUnidadeMedida)
    expect(typeof sut.idUnidadeMedida).toEqual('string')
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
    const sut = new ProdutoEntity({ ...mockProdutoProps({}), deletedAt: null })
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
    const sut = new ProdutoEntity({ ...mockProdutoProps({}), active: null as any })
    expect(sut.active).toBeDefined()
    expect(sut.active).toEqual(true)
  })

  test('Should update the descricao and updatedAt values', () => {
    const initialUpdatedAt = sut.updatedAt
    sut.update({ descricao: 'New Produto' })

    expect(sut.descricao).toBe('New Produto')
    expect(sut.updatedAt).not.toBe(initialUpdatedAt)
  })

  test('Should activate the ProdutoEntity', () => {
    sut.activate()

    expect(sut.active).toBe(true)
    expect(sut.deletedAt).toBeNull()
  })

  test('Should inactive the ProdutoEntity', () => {
    sut.inactivate()

    expect(sut.active).toBe(false)
    expect(sut.deletedAt).toBeInstanceOf(Date)
  })
})
