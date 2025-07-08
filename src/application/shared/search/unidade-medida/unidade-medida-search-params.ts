import { SearchParams } from '@/application/shared/search/search-params'

export class UnidadeMedidaSearchParams extends SearchParams {
  sortableFields: string[] = ['codigo', 'descricao', 'createdAt']
  filterableFields: string[] = ['codigo', 'descricao', 'ativo']
  joinableFields: string[] = []
}
