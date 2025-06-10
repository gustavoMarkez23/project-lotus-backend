import { faker } from '@faker-js/faker'
import { NaturezaOperacaoEntity, type NaturezaOperacaoProps } from '@/domain/entities/module-common/natureza-operacao.entity'
import { type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'

export const mockNaturezaOperacaoProps = (props: Partial<NaturezaOperacaoProps>): NaturezaOperacaoProps => ({
  id: props.id ?? null,
  descricao: props.descricao ?? faker.person.firstName(),
  cfop: props.cfop ?? faker.string.alpha({ length: { min: 4, max: 4 } }),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockNaturezaOperacaoEntity = (): NaturezaOperacaoEntity => new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({}))

export const mockOutputNaturezaOperacao = (): OutputNaturezaOperacao => ({
  id: faker.number.int(),
  descricao: faker.person.firstName(),
  cfop: faker.string.alpha({ length: { min: 4, max: 4 } }),
  active: true,
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null
})
