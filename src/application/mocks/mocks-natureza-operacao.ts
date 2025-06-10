import { type CreateNaturezaOperacaoRepository } from '@/application/protocols/natureza-operacao/create-natureza-operacao-repository'
import { NaturezaOperacaoEntity } from '@/domain/entities/module-common/natureza-operacao.entity'
import { type CreateNaturezaOperacaoRepositoryDto } from '@/domain/dtos/module-common/natureza-operacao-dtos'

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

// export const mockCreateUnidadeMedidaUsecase = (): CreateUnidadeMedida => {
//   class CreateUnidadeMedidaUsecaseStub implements CreateUnidadeMedida {
//     async execute (input: InputCreateUnidadeMedidaDto): Promise<OutputUnidadeMedida> {
//       return mockOutputUnidadeMedida()
//     }
//   }
//   return new CreateUnidadeMedidaUsecaseStub()
// }
