import { type InputUpdateProdutoDto, type OutputProduto } from '@/domain/dtos/module-common/produto-dtos'
import { type UseCase } from '@/domain/protocols/module-common/usecase'

export interface UpdateProduto extends UseCase<InputUpdateProdutoDto, OutputProduto> {}
