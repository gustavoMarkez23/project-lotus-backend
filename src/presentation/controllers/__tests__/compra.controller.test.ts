import { faker } from '@faker-js/faker'
import * as request from 'supertest'
import { Test, type TestingModule } from '@nestjs/testing'
import { type GetCompra, type CreateCompra, type CancelCompra, type AddItemCompra, type UpdateItemCompra, type RemoveItemCompra, type FinishCompra } from '@/domain/protocols/module-estoque/compra'
import { type INestApplication } from '@nestjs/common'
import { CompraController } from '@/presentation/controllers/compra.controller'
import { applyGlobalConfig } from '@/global-config'
import { mockAddItemCompraUsecase, mockCancelCompraUsecase, mockCompraProps, mockCreateCompraUsecase, mockFinishCompraUsecase, mockGetCompraUsecase, mockOutputCompra, mockRemoveItemCompraUsecase, mockUpdateCompraUsecase, mockUpdateItemCompraUsecase } from '@/domain/mocks'
import { type FinishCompraRequestDto, type CancelCompraRequestDto, type CreateCompraRequestDto } from '@/presentation/dtos/compra/compra-request.dto'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'
import { type UpdateCompra } from '@/domain/protocols/module-estoque/compra/update-compra'
import { type UpdateCompraItemRequestDto } from '@/presentation/dtos/compra/compra-item-request.dto'

const mockRequestCreateDto = (): CreateCompraRequestDto => {
  const props = mockCompraProps({})
  delete props.id
  delete props.situacao
  delete props.createdAt
  delete props.updatedAt
  delete props.deletedAt
  delete props.active
  delete props.motivoCancelamento
  return {
    ...props,
    valorDesconto: 0,
    valorFrete: 0,
    valorOutrasDespesas: 0,
    itens: props.itens?.map(item => {
      return {
        idProduto: item.idProduto,
        quantidade: item.quantidade,
        valorUnitario: item.valorUnitario
      }
    })
  }
}
describe('CompraController', () => {
  const endpoint = '/compras'
  let compraId: number
  let itemId: number
  let params: CancelCompraRequestDto
  let app: INestApplication
  let createCompraUsecaseStub: CreateCompra
  let getCompraUsecaseStub: GetCompra
  let cancelCompraUsecaseStub: CancelCompra
  let updateCompraUsecaseStub: UpdateCompra
  let finishCompraUsecaseStub: FinishCompra
  let addItemCompraUsecaseStub: AddItemCompra
  let updateItemCompraUsecaseStub: UpdateItemCompra
  let removeItemCompraUsecaseStub: RemoveItemCompra
  let mockCreateRequest: CreateCompraRequestDto
  let mockUpdateItemParam: UpdateCompraItemRequestDto
  let mockFinishCompraParam: FinishCompraRequestDto

  beforeAll(async () => {
    createCompraUsecaseStub = mockCreateCompraUsecase()
    getCompraUsecaseStub = mockGetCompraUsecase()
    cancelCompraUsecaseStub = mockCancelCompraUsecase()
    updateCompraUsecaseStub = mockUpdateCompraUsecase()
    finishCompraUsecaseStub = mockFinishCompraUsecase()
    addItemCompraUsecaseStub = mockAddItemCompraUsecase()
    updateItemCompraUsecaseStub = mockUpdateItemCompraUsecase()
    removeItemCompraUsecaseStub = mockRemoveItemCompraUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompraController],
      providers: [
        {
          provide: 'CreateCompraUsecase',
          useValue: createCompraUsecaseStub
        },
        {
          provide: 'GetCompraUsecase',
          useValue: getCompraUsecaseStub
        },
        {
          provide: 'CancelCompraUsecase',
          useValue: cancelCompraUsecaseStub
        },
        {
          provide: 'UpdateCompraUsecase',
          useValue: updateCompraUsecaseStub
        },
        {
          provide: 'AddItemCompraUsecase',
          useValue: addItemCompraUsecaseStub
        },
        {
          provide: 'UpdateItemCompraUsecase',
          useValue: updateItemCompraUsecaseStub
        },
        {
          provide: 'RemoveItemCompraUsecase',
          useValue: removeItemCompraUsecaseStub
        },
        {
          provide: 'FinishCompraUsecase',
          useValue: finishCompraUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })
  beforeEach(() => {
    compraId = faker.number.int()
    itemId = faker.number.int()
    params = {
      motivoCancelamento: faker.word.words()
    }
    mockFinishCompraParam = {
      idLocalEstoque: faker.number.int()
    }
    mockCreateRequest = mockRequestCreateDto()
    mockUpdateItemParam = {
      quantidade: faker.number.float({ min: 1, max: 100, fractionDigits: 2 }),
      valorUnitario: faker.number.float({ min: 1, max: 1000, fractionDigits: 2 })
    }
  })
  describe('/POST compras', () => {
    test('Should return 422 when invalid data is provided', async () => {
      const mockInvalidRequest = { ...mockCreateRequest, dataCompra: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createDto = { ...mockCreateRequest, invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(createCompraUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(mockCreateRequest)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new compra with success', async () => {
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockCreateRequest)
        .expect(201)

      expect(createCompraUsecaseStub.execute).toHaveBeenCalledWith(mockCreateRequest)
    })
  })
  describe('/GET/:id compras', () => {
    test('Should return 404 if compra does not exist', async () => {
      jest.spyOn(getCompraUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Compra not found using ID ${compraId}`))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${compraId}`)
        .expect(404)

      expect(response.body.message).toBe(`Compra not found using ID ${compraId}`)
    })
    test('Should return bad request (400) when id is not a number', async () => {
      const compraId = 'abc'

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${compraId}`)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(getCompraUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${compraId}`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 and the compra when found', async () => {
      const mockCompra = mockOutputCompra()
      jest.spyOn(getCompraUsecaseStub, 'execute').mockResolvedValueOnce(mockCompra)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockCompra.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockCompra.id)
      expect(response.body.data.dataCompra).toBe(mockCompra.dataCompra.toISOString())
      expect(response.body.data.idNaturezaOperacao).toBe(mockCompra.idNaturezaOperacao)
      expect(response.body.data.metodoPagamento).toBe(mockCompra.metodoPagamento)
      expect(response.body.data.situacao).toBe(mockCompra.situacao)
    })

    test('Should return 200 and the compra when found with updatedAt and deletedAt as null', async () => {
      const mockCompra = mockOutputCompra()
      mockCompra.updatedAt = null
      mockCompra.deletedAt = null

      jest.spyOn(getCompraUsecaseStub, 'execute').mockResolvedValueOnce(mockCompra)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockCompra.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockCompra.id)
      expect(response.body.data.updatedAt).toBeNull()
      expect(response.body.data.deletedAt).toBeNull()
    })
    test('Should return 200 and the compra when found with updatedAt and deletedAt as Date', async () => {
      const mockCompra = mockOutputCompra()
      const now = new Date()
      mockCompra.updatedAt = now
      mockCompra.deletedAt = now

      jest.spyOn(getCompraUsecaseStub, 'execute').mockResolvedValueOnce(mockCompra)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockCompra.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockCompra.id)
      expect(response.body.data.updatedAt).toBe(now.toISOString())
      expect(response.body.data.deletedAt).toBe(now.toISOString())
    })
  })
  describe('/POST compras/:id/cancel', () => {
    test('Should return 404 if compra does not exist', async () => {
      jest.spyOn(cancelCompraUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Compra not found using ID ${compraId}`))

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/cancel`)
        .expect(404)

      expect(response.body.message).toBe(`Compra not found using ID ${compraId}`)
    })
    test('Should return 400 if compra is not in a cancellable state', async () => {
      const error = new InvalidOperationError('Somente compras em orçamento podem ser canceladas')

      jest.spyOn(cancelCompraUsecaseStub, 'execute').mockRejectedValueOnce(error)

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/cancel`)
        .expect(400)

      expect(response.body.message).toBe('Somente compras em orçamento podem ser canceladas')
    })
    test('Should return 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .post(`${endpoint}/abc/cancel`)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(cancelCompraUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/cancel`)
        .send(params)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should cancel compra successfully', async () => {
      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/cancel`)
        .expect(200)

      expect(response.body.data.id).toBe(compraId)
      expect(response.body.data.situacao).toBe(SituacaoCompra.CANCELADA)
    })
  })
  describe('/POST compras/:id/finish', () => {
    test('Should return 404 if compra does not exist', async () => {
      jest.spyOn(finishCompraUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Compra not found using ID ${compraId}`))

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/finish`)
        .send(mockFinishCompraParam)
        .expect(404)

      expect(response.body.message).toBe(`Compra not found using ID ${compraId}`)
    })
    test('Should return 400 if compra is not in a finishable state', async () => {
      const error = new InvalidOperationError('Somente compras em orçamento podem ser finalizadas')

      jest.spyOn(finishCompraUsecaseStub, 'execute').mockRejectedValueOnce(error)

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/finish`)
        .send(mockFinishCompraParam)
        .expect(400)

      expect(response.body.message).toBe('Somente compras em orçamento podem ser finalizadas')
    })
    test('Should return 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .post(`${endpoint}/abc/finish`)
        .send(mockFinishCompraParam)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(finishCompraUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/finish`)
        .send(mockFinishCompraParam)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should finish compra successfully', async () => {
      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/finish`)
        .send(mockFinishCompraParam)
        .expect(200)

      expect(response.body.data.id).toBe(compraId)
      expect(response.body.data.situacao).toBe(SituacaoCompra.FINALIZADA)
    })
  })
  describe('/PATCH compras/:id', () => {
    test('Should return 404 if compra does not exist', async () => {
      jest.spyOn(updateCompraUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Compra not found using ID ${compraId}`))

      const updateDto = { dataCompra: new Date().toISOString() }

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${compraId}`)
        .send(updateDto)
        .expect(404)

      expect(response.body.message).toBe(`Compra not found using ID ${compraId}`)
    })
    test('Should return 422 if invalid data is provided', async () => {
      const updateDto = { dataCompra: '' }

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${compraId}`)
        .send(updateDto)
        .expect(422)

      expect(response.body.message).toContain('dataCompra must be a Date instance')
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(updateCompraUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${compraId}`)
        .send({ dataCompra: new Date().toISOString() })
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should update compra successfully', async () => {
      const mockCompra = mockOutputCompra()
      const updateDto = { dataCompra: mockCompra.dataCompra.toISOString() }

      jest.spyOn(updateCompraUsecaseStub, 'execute').mockResolvedValueOnce(mockCompra)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${mockCompra.id}`)
        .send(updateDto)
        .expect(200)

      expect(response.body.data.id).toBe(mockCompra.id)
      expect(response.body.data.dataCompra).toBe(mockCompra.dataCompra.toISOString())
    })
  })
  describe('/POST compras/:id/itens', () => {
    test('Should return 404 if compra does not exist', async () => {
      jest.spyOn(addItemCompraUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Compra not found using ID ${compraId}`))

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/itens`)
        .send({ itens: [] })
        .expect(404)

      expect(response.body.message).toBe(`Compra not found using ID ${compraId}`)
    })
    test('Should return 422 when invalid item data is provided', async () => {
      const invalidItem = { idProduto: null, quantidade: 0, valorUnitario: -10 }

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/itens`)
        .send({ itens: [invalidItem] })
        .expect(422)

      expect(response.body.message).toEqual(
        [
          'itens.0.idProduto should not be empty',
          'itens.0.idProduto must be a number conforming to the specified constraints',
          'itens.0.quantidade must not be less than 1',
          'itens.0.valorUnitario must not be less than 0'
        ]
      )
    })
    test('Should return 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .post(`${endpoint}/abc/itens`)
        .send({ itens: [] })
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(addItemCompraUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${compraId}/itens`)
        .send({ itens: [] })
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should add item(s) to compra successfully', async () => {
      const mockCompra = mockOutputCompra()
      const mockItens = mockCompra.itens.map(item => ({
        idProduto: item.idProduto,
        quantidade: item.quantidade,
        valorUnitario: item.valorUnitario
      }))

      jest.spyOn(addItemCompraUsecaseStub, 'execute').mockResolvedValueOnce(mockCompra)

      const response = await request(app.getHttpServer())
        .post(`${endpoint}/${mockCompra.id}/itens`)
        .send({ itens: mockItens })
        .expect(201)

      expect(response.body.data.id).toBe(mockCompra.id)
      expect(response.body.data.itens).toHaveLength(mockCompra.itens.length)
    })
  })
  describe('/PUT compras/:id/itens/:iditem', () => {
    test('Should return 404 if compra does not exist', async () => {
      jest.spyOn(updateItemCompraUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Compra not found using ID ${compraId}`))

      const response = await request(app.getHttpServer())
        .put(`${endpoint}/${compraId}/itens/${itemId}`)
        .send(mockUpdateItemParam)
        .expect(404)

      expect(response.body.message).toBe(`Compra not found using ID ${compraId}`)
    })
    test('Should return 422 when invalid item data is provided', async () => {
      const invalidItem = { quantidade: 0, valorUnitario: -10 }

      const response = await request(app.getHttpServer())
        .put(`${endpoint}/${compraId}/itens/${itemId}`)
        .send(invalidItem)
        .expect(422)

      expect(response.body.message).toEqual(
        [
          'quantidade must not be less than 1',
          'valorUnitario must not be less than 0'
        ]
      )
    })
    test('Should return 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .put(`${endpoint}/abc/itens/def`)
        .send(mockUpdateItemParam)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(updateItemCompraUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .put(`${endpoint}/${compraId}/itens/${itemId}`)
        .send(mockUpdateItemParam)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should add item(s) to compra successfully', async () => {
      const mockCompra = mockOutputCompra()
      const mockItens = mockCompra.itens.map(item => ({
        quantidade: item.quantidade,
        valorUnitario: item.valorUnitario
      }))[0]

      jest.spyOn(updateItemCompraUsecaseStub, 'execute').mockResolvedValueOnce(mockCompra)

      const response = await request(app.getHttpServer())
        .put(`${endpoint}/${compraId}/itens/${itemId}`)
        .send(mockItens)
        .expect(200)

      expect(response.body.data.id).toBe(mockCompra.id)
      expect(response.body.data.itens[0].quantidade).toBe(mockCompra.itens[0].quantidade)
      expect(response.body.data.itens[0].valorUnitario).toBe(mockCompra.itens[0].valorUnitario)
    })
  })
  describe('/DELETE compras/:id/itens/:iditem', () => {
    test('Should return 404 if compra does not exist', async () => {
      jest.spyOn(removeItemCompraUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Compra not found using ID ${compraId}`))

      const response = await request(app.getHttpServer())
        .delete(`${endpoint}/${compraId}/itens/${itemId}`)
        .expect(404)

      expect(response.body.message).toBe(`Compra not found using ID ${compraId}`)
    })
    test('Should return 400 when id is not a number', async () => {
      const response = await request(app.getHttpServer())
        .delete(`${endpoint}/abc/itens/def`)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(removeItemCompraUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .delete(`${endpoint}/${compraId}/itens/${itemId}`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
  })
})
