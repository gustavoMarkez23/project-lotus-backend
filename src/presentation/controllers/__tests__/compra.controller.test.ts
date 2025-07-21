import * as request from 'supertest'
import { Test, type TestingModule } from '@nestjs/testing'
import { type CreateCompra } from '@/domain/protocols/module-estoque/compra'
import { type INestApplication } from '@nestjs/common'
import { CompraController } from '@/presentation/controllers/compra.controller'
import { applyGlobalConfig } from '@/global-config'
import { mockCompraProps, mockCreateCompraUsecase } from '@/domain/mocks'
import { type CreateCompraRequestDto } from '@/presentation/dtos/compra/compra-request.dto'

const mockRequestCreateDto = (): CreateCompraRequestDto => {
  const props = mockCompraProps({})
  delete props.id
  delete props.situacao
  delete props.createdAt
  delete props.updatedAt
  delete props.deletedAt
  delete props.active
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
  let app: INestApplication
  let createCompraUsecaseStub: CreateCompra
  let mockCreateRequest: CreateCompraRequestDto

  beforeAll(async () => {
    createCompraUsecaseStub = mockCreateCompraUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CompraController],
      providers: [
        {
          provide: 'CreateCompraUsecase',
          useValue: createCompraUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })
  beforeEach(() => {
    mockCreateRequest = mockRequestCreateDto()
  })
  describe('/POST grupos', () => {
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
})
