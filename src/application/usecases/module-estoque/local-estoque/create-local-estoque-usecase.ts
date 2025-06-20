import { type CreateLocalEstoqueRepository } from '@/application/protocols/local-estoque/create-local-estoque-repository'
import { type InputCreateLocalEstoqueDto, LocalEstoqueOutputMapper, type OutputLocalEstoque } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { LocalEstoqueEntity } from '@/domain/entities/module-estoque/local-estoque.entity'
import { type CreateLocalEstoque } from '@/domain/protocols/module-estoque/local-estoque/create-local-estoque'

export class CreateLocalEstoqueUsecase implements CreateLocalEstoque {
  constructor (private readonly createEntityRepository: CreateLocalEstoqueRepository) {}
  async execute (input: InputCreateLocalEstoqueDto): Promise<OutputLocalEstoque> {
    const entity = new LocalEstoqueEntity(input)
    const localEstoque = await this.createEntityRepository.create(entity.toJSON())
    return LocalEstoqueOutputMapper(localEstoque)
  }
}
