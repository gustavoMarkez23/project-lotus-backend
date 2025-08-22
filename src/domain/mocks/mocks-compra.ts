import { faker } from '@faker-js/faker'
import { CompraEntity, type CompraProps } from '@/domain/entities/module-estoque/compra.entity'
import { mockCompraItemEntity, mockCompraItemProps, mockOutputCompraItem } from '@/domain/mocks'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { MetodoPagamento } from '@/domain/enums/metodo-pagamento.enum'
import { type InputUpdateCompraDto, type InputCancelCompraDto, type InputCreateCompraDto, type OutputCompra, type InputFinishCompraDto } from '@/domain/dtos/module-estoque/compra-dtos'
import { type GetCompra, type CreateCompra, type CancelCompra, type AddItemCompra, type UpdateCompra, type UpdateItemCompra, type RemoveItemCompra, type FinishCompra } from '@/domain/protocols/module-estoque/compra'
import { type InputRemoveItemCompraDto, type InputUpdateItemCompraDto, type InputAddItemCompraDto } from '@/domain/dtos/module-estoque/compra-item-dtos'

export const mockCompraProps = (props: Partial<CompraProps>): CompraProps => ({
  id: props.id ?? null,
  idNaturezaOperacao: props.idNaturezaOperacao ?? faker.number.int(),

  dataCompra: props.dataCompra ?? faker.date.anytime(),
  situacao: props.situacao ?? SituacaoCompra.ORCAMENTO,
  metodoPagamento: props.metodoPagamento ?? faker.helpers.arrayElement<MetodoPagamento>([MetodoPagamento.VISTA, MetodoPagamento.PRAZO]),

  valorDesconto: props.valorDesconto ?? faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),
  valorFrete: props.valorFrete ?? faker.number.float({ min: 0, max: 200, fractionDigits: 2 }),
  valorOutrasDespesas: props.valorOutrasDespesas ?? faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),
  motivoCancelamento: props.motivoCancelamento ?? null,

  createdAt: props.createdAt ?? faker.date.anytime(),
  updatedAt: props.updatedAt ?? faker.date.anytime(),
  deletedAt: props.deletedAt ?? null,
  active: props.active ?? true,

  itens: props.itens ?? [mockCompraItemEntity(), mockCompraItemEntity()]
})

export const mockCompraEntity = (): CompraEntity => new CompraEntity(mockCompraProps({}))

export const mockInputCreateCompraDto = (): InputCreateCompraDto => ({
  idNaturezaOperacao: faker.number.int(),
  dataCompra: faker.date.anytime(),
  metodoPagamento: faker.helpers.arrayElement<MetodoPagamento>([MetodoPagamento.VISTA, MetodoPagamento.PRAZO]),
  valorDesconto: faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),
  valorFrete: faker.number.float({ min: 0, max: 200, fractionDigits: 2 }),
  valorOutrasDespesas: faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),
  itens: [mockCompraItemProps({})]
})

export const mockInputUpdateCompraDto = (id: number): InputUpdateCompraDto => ({
  id,
  idNaturezaOperacao: faker.number.int(),
  dataCompra: faker.date.anytime(),
  metodoPagamento: faker.helpers.arrayElement<MetodoPagamento>([MetodoPagamento.VISTA, MetodoPagamento.PRAZO]),
  valorDesconto: faker.number.float({ min: 0, max: 100, fractionDigits: 2 }),
  valorFrete: faker.number.float({ min: 0, max: 200, fractionDigits: 2 }),
  valorOutrasDespesas: faker.number.float({ min: 0, max: 100, fractionDigits: 2 })
})

export const mockOutputCompra = (): OutputCompra => {
  const valorDesconto = faker.number.float({ min: 0, max: 100, fractionDigits: 2 })
  const valorFrete = faker.number.float({ min: 0, max: 200, fractionDigits: 2 })
  const valorOutrasDespesas = faker.number.float({ min: 0, max: 100, fractionDigits: 2 })
  const itens = [
    mockOutputCompraItem(),
    mockOutputCompraItem()
  ]
  const valorProdutos = itens.reduce((acc, item): number => acc + item.valorTotal, 0)
  const valorTotal = valorProdutos + valorFrete + valorOutrasDespesas - valorDesconto
  return {
    id: faker.number.int(),
    dataCompra: faker.date.anytime(),
    idNaturezaOperacao: faker.number.int(),
    metodoPagamento: faker.helpers.arrayElement<MetodoPagamento>([MetodoPagamento.VISTA, MetodoPagamento.PRAZO]),
    situacao: faker.helpers.arrayElement<SituacaoCompra>([SituacaoCompra.ORCAMENTO, SituacaoCompra.CANCELADA, SituacaoCompra.FINALIZADA]),
    motivoCancelamento: faker.word.words(),

    valorDesconto,
    valorFrete,
    valorOutrasDespesas,
    valorProdutos,
    valorTotal,
    itens,
    active: true,
    createdAt: faker.date.anytime(),
    updatedAt: faker.date.anytime(),
    deletedAt: null
  }
}

export const mockCreateCompraUsecase = (): CreateCompra => {
  class CreateCompraUsecaseStub implements CreateCompra {
    async execute (input: InputCreateCompraDto): Promise<OutputCompra> {
      return mockOutputCompra()
    }
  }
  return new CreateCompraUsecaseStub()
}

export const mockGetCompraUsecase = (): GetCompra => {
  class GetCompraUsecaseStub implements GetCompra {
    async execute (input: number): Promise<OutputCompra> {
      return await Promise.resolve(mockOutputCompra())
    }
  }
  return new GetCompraUsecaseStub()
}
export const mockCancelCompraUsecase = (): CancelCompra => {
  class CancelCompraUsecaseStub implements CancelCompra {
    async execute (input: InputCancelCompraDto): Promise<OutputCompra> {
      const compra = new CompraEntity(mockCompraProps({ id: input.idCompra, situacao: SituacaoCompra.ORCAMENTO }))
      compra.cancelar(input.motivoCancelamento)
      return await Promise.resolve(compra)
    }
  }
  return new CancelCompraUsecaseStub()
}
export const mockFinishCompraUsecase = (): FinishCompra => {
  class FinishCompraUsecaseStub implements FinishCompra {
    async execute (input: InputFinishCompraDto): Promise<OutputCompra> {
      const compra = new CompraEntity(mockCompraProps({ id: input.idCompra, situacao: SituacaoCompra.ORCAMENTO }))
      compra.finalizar()
      return await Promise.resolve(compra)
    }
  }
  return new FinishCompraUsecaseStub()
}
export const mockUpdateCompraUsecase = (): UpdateCompra => {
  class UpdateCompraUsecaseStub implements UpdateCompra {
    async execute (input: InputUpdateCompraDto): Promise<OutputCompra> {
      return await Promise.resolve(mockOutputCompra())
    }
  }
  return new UpdateCompraUsecaseStub()
}
export const mockAddItemCompraUsecase = (): AddItemCompra => {
  class AddItemCompraUsecaseStub implements AddItemCompra {
    async execute (input: InputAddItemCompraDto): Promise<OutputCompra> {
      return await Promise.resolve(mockOutputCompra())
    }
  }
  return new AddItemCompraUsecaseStub()
}

export const mockUpdateItemCompraUsecase = (): UpdateItemCompra => {
  class UpdateItemCompraUsecaseStub implements UpdateItemCompra {
    async execute (input: InputUpdateItemCompraDto): Promise<OutputCompra> {
      return await Promise.resolve(mockOutputCompra())
    }
  }
  return new UpdateItemCompraUsecaseStub()
}

export const mockRemoveItemCompraUsecase = (): RemoveItemCompra => {
  class RemoveItemCompraUsecaseStub implements RemoveItemCompra {
    async execute (input: InputRemoveItemCompraDto): Promise<OutputCompra> {
      return await Promise.resolve(mockOutputCompra())
    }
  }
  return new RemoveItemCompraUsecaseStub()
}
