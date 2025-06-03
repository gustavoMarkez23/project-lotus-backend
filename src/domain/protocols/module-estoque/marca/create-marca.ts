import { type InputCreateMarcaDto, type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface CreateMarca extends UseCase<InputCreateMarcaDto, OutputMarca> {}
