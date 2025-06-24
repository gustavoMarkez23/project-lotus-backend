import { mockNaturezaOperacaoProps, mockOutputNaturezaOperacao } from '@/domain/mocks'
import { type InputCreateNaturezaOperacaoDto, type OutputNaturezaOperacao, type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type CreateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/create-natureza-operacao'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { type GetNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/get-natureza-operacao-repository'
import { type UpdateNaturezaOperacaoRepository } from '../protocols/natureza-operacao/update-natureza-operacao-repository'

export const mockCreateNaturezaOperacaoRepository = (): CreateNaturezaOperacaoRepository => {
  class CreateNaturezaOperacaoRepositoryStub implements CreateNaturezaOperacaoRepository {
    async create (data: CreateNaturezaOperacaoRepositoryDto): Promise<NaturezaOperacaoEntity> {
      return await Promise.resolve(new NaturezaOperacaoEntity({ ...data }))
    }
  }
  return new CreateNaturezaOperacaoRepositoryStub()
}

export const mockGetNaturezaOperacaoRepository = (): GetNaturezaOperacaoRepository => {
  class GetNaturezaOperacaoRepositoryStub implements GetNaturezaOperacaoRepository {
    async findById (id: number): Promise<NaturezaOperacaoEntity | null> {
      return await Promise.resolve(new NaturezaOperacaoEntity(mockNaturezaOperacaoProps({ id })))
    }
  }
  return new GetNaturezaOperacaoRepositoryStub()
}

export const mockUpdateNaturezaOperacaoRepository = (): UpdateNaturezaOperacaoRepository => {
  class UpdateNaturezaOperacaoRepositoryStub implements UpdateNaturezaOperacaoRepository {
    async update (data: NaturezaOperacaoEntity, id: number): Promise<void> {}
  }
  return new UpdateNaturezaOperacaoRepositoryStub()
}

export const mockCreateNaturezaOperacaoUsecase = (): CreateNaturezaOperacao => {
  class CreateNaturezaOperacaoUsecaseStub implements CreateNaturezaOperacao {
    async execute (input: InputCreateNaturezaOperacaoDto): Promise<OutputNaturezaOperacao> {
      return mockOutputNaturezaOperacao()
    }
  }
  return new CreateNaturezaOperacaoUsecaseStub()
}
