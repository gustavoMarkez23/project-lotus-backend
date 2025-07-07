import { SearchParams } from '@/application/shared/search/search-params'

export class NaturezaOperacaoSearchParams extends SearchParams {
  sortableFields: string[] = ['descricao', 'createdAt', 'cfop']
  filterableFields: string[] = ['descricao', 'ativo']
  joinableFields: string[] = []
}
