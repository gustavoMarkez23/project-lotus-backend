import { ProdutoEntity } from '@/domain/entities/module-common/produto.entity'
import { type Produto } from '@prisma/client'

export const ProdutoModelMapper = (model: Produto): ProdutoEntity => {
  const { valorCusto, valorVendaPrazo, valorVendaVista, margemLucro, ...data } = model
  return new ProdutoEntity({
    ...data,
    valorVendaPrazo: Number(valorVendaPrazo),
    valorVendaVista: Number(valorVendaVista),
    valorCusto: Number(valorCusto),
    margemLucro: Number(margemLucro)
  })
}
