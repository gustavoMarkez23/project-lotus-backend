import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { applyGlobalConfig } from '@/global-config'
import { mockOutputProduto, mockProdutoProps } from '@/domain/mocks'
import { type CreateProduto } from '@/domain/protocols/module-common/produto/create-produto'
import { type CreateProdutoRequestDto } from '@/presentation/dtos/produto/create-produto-request.dto'
import { ProdutoController } from '@/presentation/controllers/produto-controller'
import { mockCreateProdutoUsecase } from '@/application/mocks'

const mockRequestDto = (): CreateProdutoRequestDto => {
  const props = mockProdutoProps({})
  delete props.id
  delete props.createdAt
  delete props.updatedAt
  delete props.deletedAt
  delete props.active
  return props
}
describe('ProdutoController', () => {
  let app: INestApplication
  let createProdutoUsecaseStub: CreateProduto
  const endpoint = '/produtos'
  let mockRequest: CreateProdutoRequestDto

  beforeAll(async () => {
    createProdutoUsecaseStub = mockCreateProdutoUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProdutoController],
      providers: [
        {
          provide: 'CreateProdutoUsecase',
          useValue: createProdutoUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })

  beforeEach(() => {
    mockRequest = mockRequestDto()
  })
  describe('/POST unidademedidas', () => {
    test('Should return 422 when invalid descricao is provided', async () => {
      const mockInvalidRequest = { ...mockRequest, descricao: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createDto = { ...mockRequest, invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(createProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(mockRequest)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new produto with success', async () => {
      const mockProdutoOutput = mockOutputProduto()
      const createProdutoDto = {
        codigoBarra: mockProdutoOutput.codigoBarra,
        descricao: mockProdutoOutput.descricao,
        idGrupo: mockProdutoOutput.idGrupo,
        idMarca: mockProdutoOutput.idMarca,
        idUnidadeMedida: mockProdutoOutput.idUnidadeMedida,
        margemLucro: mockProdutoOutput.margemLucro,
        valorCusto: mockProdutoOutput.valorCusto,
        valorVendaPrazo: mockProdutoOutput.valorVendaPrazo,
        valorVendaVista: mockProdutoOutput.valorVendaVista
      }

      await request(app.getHttpServer())
        .post(endpoint)
        .send(createProdutoDto)
        .expect(201)

      expect(createProdutoUsecaseStub.execute).toHaveBeenCalledWith(createProdutoDto)
    })
  })
})
