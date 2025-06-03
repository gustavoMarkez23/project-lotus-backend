import { type InputUpdateMarcaDto, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface UpdateMarca extends UseCase<InputUpdateMarcaDto, OutputMarca> {}
