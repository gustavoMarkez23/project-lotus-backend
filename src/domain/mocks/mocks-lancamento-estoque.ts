import { faker } from '@faker-js/faker'
import { LancamentoEstoqueEntity, type LancamentoEstoqueProps } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { LancamentoEstoqueOrigem } from '@/domain/enums/lancamento-estoque-origem.enum'
import { LancamentoEstoqueTipo } from '@/domain/enums/lancamento-estoque-tipo.enum'
import { type CreateLancamentoEstoqueEvent } from '@/domain/protocols/module-estoque/lancamento-estoque/create-lancamento-estoque.event'
import { type AbstractLancamentoEstoqueDomainEvent } from '@/domain/events/abstract-lancamento-estoque.domain-event'
import { EntradaEstoqueDomainEvent } from '@/domain/events/entrada-estoque.domain-event'

export const mockLancamentoEstoqueProps = (props: Partial<LancamentoEstoqueProps>): LancamentoEstoqueProps => ({
  id: props.id ?? null,
  idLocalEstoque: props.idLocalEstoque ?? faker.number.int(),
  idProduto: props.idProduto ?? faker.number.int(),
  origem: props.origem ?? faker.helpers.arrayElement<LancamentoEstoqueOrigem>([LancamentoEstoqueOrigem.COMPRA, LancamentoEstoqueOrigem.VENDA, LancamentoEstoqueOrigem.AJUSTE]),
  tipo: props.tipo ?? faker.helpers.arrayElement<LancamentoEstoqueTipo>([LancamentoEstoqueTipo.ENTRADA, LancamentoEstoqueTipo.SAIDA, LancamentoEstoqueTipo.AJUSTE, LancamentoEstoqueTipo.TRANSFERENCIA]),
  quantidade: props.quantidade ?? faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),
  data: props.data ?? faker.date.anytime(),
  idReferencia: props.idReferencia ?? faker.number.int(),
  observacao: props.observacao ?? faker.person.firstName()
})

export const mockLancamentoEstoqueEntity = (): LancamentoEstoqueEntity => new LancamentoEstoqueEntity(mockLancamentoEstoqueProps({}))

export const mockEntradaEstoqueDomainEvent = (props: { idProduto?: number, idLocalEstoque?: number, quantidade?: number }): EntradaEstoqueDomainEvent => {
  return new EntradaEstoqueDomainEvent(
    props.idProduto ?? faker.number.int(),
    props.idLocalEstoque ?? faker.number.int(),
    props.quantidade ?? faker.number.float({ min: 0, max: 100, fractionDigits: 2 })
  )
}

export const mockCreateLancamentoHandlerEstoque = (): CreateLancamentoEstoqueEvent => {
  class CreateLancamentoEstoqueHandlerStub implements CreateLancamentoEstoqueEvent {
    async handle (input: AbstractLancamentoEstoqueDomainEvent): Promise<void> {}
  }
  return new CreateLancamentoEstoqueHandlerStub()
}
