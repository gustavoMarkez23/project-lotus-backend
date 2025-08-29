import { type EnderecoProps } from '@/domain/entities/module-common/pessoa/endereco.entity'
import { faker } from '@faker-js/faker'

export const mockEnderecoProps = (props: Partial<EnderecoProps>): EnderecoProps => ({
  id: props.id ?? null,
  logradouro: props.logradouro ?? faker.location.street(),
  numero: props.numero ?? faker.location.buildingNumber(),
  bairro: props.bairro ?? faker.location.secondaryAddress(),
  cidade: props.cidade ?? faker.location.city(),
  cep: props.cep ?? faker.location.zipCode('########'),
  uf: props.uf ?? faker.location.state({ abbreviated: true }),
  complemento: props.complemento ?? faker.location.direction(),
  isPrincipal: props.isPrincipal ?? faker.datatype.boolean(),
  active: props.active ?? true,
  createdAt: props.createdAt ?? faker.date.past(),
  updatedAt: props.updatedAt ?? faker.date.recent(),
  deletedAt: props.deletedAt ?? null
})
