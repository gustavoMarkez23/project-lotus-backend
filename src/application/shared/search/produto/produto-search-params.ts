import { SearchParams } from '@/application/shared/search/search-params'

export class ProdutoSearchParams extends SearchParams {
  sortableFields: string[] = ['id', 'descricao', 'createdAt']
  filterableFields: string[] = ['descricao', 'ativo', 'codigoBarra', 'marca', 'grupo']
  joinableFields: string[] = ['grupo', 'marca']
}
