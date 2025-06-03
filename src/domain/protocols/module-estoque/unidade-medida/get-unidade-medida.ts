import { type InputGetUnidadeMedidaDto, type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface GetUnidadeMedida extends UseCase<InputGetUnidadeMedidaDto, OutputUnidadeMedida> {}
