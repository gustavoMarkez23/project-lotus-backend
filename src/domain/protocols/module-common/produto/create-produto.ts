import { type InputCreateProdutoDto, type OutputProduto } from '@/domain/dtos/module-common/produto-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface CreateProduto extends UseCase<InputCreateProdutoDto, OutputProduto> {}
