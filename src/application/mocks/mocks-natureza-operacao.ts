import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { type InputCreateNaturezaOperacaoDto, type OutputNaturezaOperacao, type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { type CreateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/create-natureza-operacao'
import { mockOutputNaturezaOperacao } from '@/domain/mocks'

export const mockCreateNaturezaOperacaoRepository = (): CreateNaturezaOperacaoRepository => {
  class CreateNaturezaOperacaoRepositoryStub implements CreateNaturezaOperacaoRepository {
    async create (data: CreateNaturezaOperacaoRepositoryDto): Promise<NaturezaOperacaoEntity> {
      return await Promise.resolve(new NaturezaOperacaoEntity({ ...data }))
    }
  }
  return new CreateNaturezaOperacaoRepositoryStub()
}
// export const mockGetUnidadeMedidaRepository = (): GetUnidadeMedidaRepository => {
//   class GetUnidadeMedidaRepositoryStub implements GetUnidadeMedidaRepository {
//     async findByCodigo (codigo: string): Promise<UnidadeMedidaEntity | null> {
//       return await Promise.resolve(new UnidadeMedidaEntity(mockUnidadeMedidaProps({ codigo })))
//     }
//   }
//   return new GetUnidadeMedidaRepositoryStub()
// }

export const mockCreateNaturezaOperacaoUsecase = (): CreateNaturezaOperacao => {
  class CreateNaturezaOperacaoUsecaseStub implements CreateNaturezaOperacao {
    async execute (input: InputCreateNaturezaOperacaoDto): Promise<OutputNaturezaOperacao> {
      return mockOutputNaturezaOperacao()
    }
  }
  return new CreateNaturezaOperacaoUsecaseStub()
}
