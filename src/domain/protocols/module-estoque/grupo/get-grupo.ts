import { type InputGetGrupoDto, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface GetGrupo extends UseCase<InputGetGrupoDto, OutputGrupo> {}
