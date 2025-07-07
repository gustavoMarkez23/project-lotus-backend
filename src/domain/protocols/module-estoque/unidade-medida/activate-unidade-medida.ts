import { type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface ActivateUnidadeMedida extends UseCase<string, OutputUnidadeMedida> {}
