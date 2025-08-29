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
})
