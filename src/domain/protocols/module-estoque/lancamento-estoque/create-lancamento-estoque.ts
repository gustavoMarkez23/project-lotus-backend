import { type AbstractLancamentoEstoqueEvent } from '@/domain/events/abstract-lancamento-estoque.event'
import { type EventHandler } from '@/domain/protocols/module-common/event-handler'

export interface CreateLancamentoEstoque extends EventHandler<AbstractLancamentoEstoqueEvent> {}
