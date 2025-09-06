import { type EnderecoProps } from '@/domain/entities/module-common/pessoa/endereco.entity'
import { faker } from '@faker-js/faker'
import { UfEnum } from '../enums/uf.enum'

export const mockEnderecoProps = (props: Partial<EnderecoProps>): EnderecoProps => ({
  id: props.id ?? null,
  logradouro: props.logradouro ?? faker.location.street(),
  numero: props.numero ?? faker.location.buildingNumber(),
  bairro: props.bairro ?? faker.location.secondaryAddress(),
  cidade: props.cidade ?? faker.location.city(),
  cep: props.cep ?? faker.location.zipCode('########'),
  uf: props.uf ?? faker.helpers.arrayElement(Object.values(UfEnum)),
  complemento: props.complemento ?? faker.location.direction(),
  main: props.main ?? false
})
