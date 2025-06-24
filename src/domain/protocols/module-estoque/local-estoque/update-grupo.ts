import { type InputUpdateGrupoDto, type OutputGrupo } from '@/domain/dtos/module-estoque/grupo-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface UpdateGrupo extends UseCase<InputUpdateGrupoDto, OutputGrupo> {}
