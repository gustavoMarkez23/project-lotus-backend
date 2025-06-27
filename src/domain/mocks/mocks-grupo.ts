import { faker } from '@faker-js/faker'
import { GrupoEntity, type GrupoProps } from '@/domain/entities/module-estoque/grupo.entity'
import { type InputCreateGrupoDto, type InputUpdateGrupoDto, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { type GetGrupo } from '@/domain/protocols/module-estoque/grupo/get-grupo'
import { type UpdateGrupo } from '@/domain//protocols/module-estoque/grupo/update-grupo'
import { type DeactivateGrupo } from '@/domain//protocols/module-estoque/grupo/deactivate-grupo'
import { type ActivateGrupo } from '@/domain//protocols/module-estoque/grupo/activate-grupo'

export const mockGrupoProps = (props: Partial<GrupoProps>): GrupoProps => ({
  id: props.id ?? null,
  descricao: props.descricao ?? faker.person.firstName(),
  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true
})

export const mockGrupoEntity = (): GrupoEntity => new GrupoEntity(mockGrupoProps({}))

export const mockOutputGrupo = (): OutputGrupo => ({
  id: faker.number.int(),
  descricao: faker.person.firstName(),
  active: true,
  createdAt: faker.date.anytime(),
  updatedAt: faker.date.anytime(),
  deletedAt: null
})

export const mockCreateGrupoUsecase = (): CreateGrupo => {
  class CreateGrupoUsecaseStub implements CreateGrupo {
    async execute (input: InputCreateGrupoDto): Promise<OutputGrupo> {
      return mockOutputGrupo()
    }
  }
  return new CreateGrupoUsecaseStub()
}
export const mockgetGrupoUsecase = (): GetGrupo => {
  class GetGrupoUsecaseStub implements GetGrupo {
    async execute (input: number): Promise<OutputGrupo> {
      return await Promise.resolve(mockOutputGrupo())
    }
  }
  return new GetGrupoUsecaseStub()
}
export const mockUpdateGrupoUsecase = (): UpdateGrupo => {
  class UpdateGrupoUsecaseStub implements UpdateGrupo {
    async execute (input: InputUpdateGrupoDto): Promise<OutputGrupo> {
      return await Promise.resolve(mockOutputGrupo())
    }
  }
  return new UpdateGrupoUsecaseStub()
}
export const mockDeactivateGrupoUsecase = (): DeactivateGrupo => {
  class DeactivateGrupoUsecaseStub implements DeactivateGrupo {
    async execute (input: number): Promise<OutputGrupo> {
      return await Promise.resolve(mockOutputGrupo())
    }
  }
  return new DeactivateGrupoUsecaseStub()
}
export const mockActivateGrupoUsecase = (): ActivateGrupo => {
  class ActivateGrupoUsecaseStub implements ActivateGrupo {
    async execute (input: number): Promise<OutputGrupo> {
      return await Promise.resolve(mockOutputGrupo())
    }
  }
  return new ActivateGrupoUsecaseStub()
}
