import { LancamentoEstoqueEntity } from '@/domain/entities/module-estoque/lancamento-estoque.entity'
import { type AbstractLancamentoEstoqueDomainEvent } from '@/domain/events/abstract-lancamento-estoque.domain-event'
import { type CreateLancamentoEstoqueEvent } from '@/domain/protocols/module-estoque/lancamento-estoque/create-lancamento-estoque.event'
import { type CreateLancamentoEstoqueRepository } from '@/application/protocols/lancamento-estoque/create-lancamento-estoque-repository'

export class CreateLancamentoEstoqueHandler implements CreateLancamentoEstoqueEvent {
  constructor (private readonly createLancamentoEstoqueRepository: CreateLancamentoEstoqueRepository) {}
  async handle (input: AbstractLancamentoEstoqueDomainEvent): Promise<void> {
    const lancamento = new LancamentoEstoqueEntity({
      idProduto: input.idProduto,
      idLocalEstoque: input.idLocalEstoque,
      quantidade: input.quantidade,
      tipo: input.tipo,
      origem: input.origem,
      idReferencia: input.idReferencia ?? null,
      observacao: input.observacao
    })

    await this.createLancamentoEstoqueRepository.create(lancamento)
  }
}
