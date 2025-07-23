import { faker } from '@faker-js/faker'
import * as request from 'supertest'
import { Test, type TestingModule } from '@nestjs/testing'
import { type GetCompra, type CreateCompra, type CancelCompra } from '@/domain/protocols/module-estoque/compra'
import { type INestApplication } from '@nestjs/common'
import { CompraController } from '@/presentation/controllers/compra.controller'
import { applyGlobalConfig } from '@/global-config'
import { mockCancelCompraUsecase, mockCompraProps, mockCreateCompraUsecase, mockGetCompraUsecase, mockOutputCompra } from '@/domain/mocks'
import { type CancelCompraRequestDto, type CreateCompraRequestDto } from '@/presentation/dtos/compra/compra-request.dto'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { SituacaoCompra } from '@/domain/enums/situacao-compra.enum'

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
  let params: CancelCompraRequestDto
  let app: INestApplication
  let createCompraUsecaseStub: CreateCompra
  let getCompraUsecaseStub: GetCompra
  let cancelCompraUsecaseStub: CancelCompra
  let mockCreateRequest: CreateCompraRequestDto

  beforeAll(async () => {
    createCompraUsecaseStub = mockCreateCompraUsecase()
    getCompraUsecaseStub = mockGetCompraUsecase()
    cancelCompraUsecaseStub = mockCancelCompraUsecase()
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
    params = {
      motivoCancelamento: faker.word.words()
    }
    mockCreateRequest = mockRequestCreateDto()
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
})
