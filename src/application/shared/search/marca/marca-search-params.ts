import { SearchParams } from '@/application/shared/search/search-params'

export class MarcaSearchParams extends SearchParams {
  sortableFields: string[] = ['descricao', 'createdAt']
  filterableFields: string[] = ['descricao', 'ativo']
  joinableFields: string[] = []
}
