import { type AbstractLancamentoEstoqueDomainEvent } from '@/domain/events/abstract-lancamento-estoque.domain-event'
import { type EventHandler } from '@/domain/protocols/module-common/event-handler'

export interface CreateLancamentoEstoqueEvent extends EventHandler<AbstractLancamentoEstoqueDomainEvent> {}
