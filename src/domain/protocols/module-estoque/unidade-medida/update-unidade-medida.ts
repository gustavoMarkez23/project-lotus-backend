import { type InputUpdateUnidadeMedidaDto, type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface UpdateUnidadeMedida extends UseCase<InputUpdateUnidadeMedidaDto, OutputUnidadeMedida> {}
