import { SearchParams } from '@/application/shared/search/search-params'

export class UnidadeMedidaSearchParams extends SearchParams {
  sortableFields: string[] = ['id', 'descricao', 'createdAt']
  filterableFields: string[] = ['id', 'descricao', 'ativo']
  joinableFields: string[] = []
}
