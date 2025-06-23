import { type GetLocalEstoqueRepository } from '@/application/protocols/local-estoque/get-local-estoque-repository'
import { LocalEstoqueOutputMapper, type OutputLocalEstoque } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { type GetLocalEstoque } from '@/domain/protocols/module-estoque/local-estoque/get-local-estoque'

export class GetLocalEstoqueUsecase implements GetLocalEstoque {
  constructor (private readonly getLocalEstoqueRepository: GetLocalEstoqueRepository) {}
  async execute (id: number): Promise<OutputLocalEstoque | null> {
    const output = await this.getLocalEstoqueRepository.findById(id)
    if (output) { return LocalEstoqueOutputMapper(output) }
    return null
  }
}
