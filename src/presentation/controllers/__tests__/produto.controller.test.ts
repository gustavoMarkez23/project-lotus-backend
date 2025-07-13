import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { applyGlobalConfig } from '@/global-config'
import { mockActivateProdutoUsecase, mockCreateProdutoUsecase, mockDeactivateProdutoUsecase, mockgetProdutoUsecase, mockOutputProduto, mockProdutoProps, mockSearchProdutoUsecase, mockUpdateProdutoUsecase } from '@/domain/mocks'
import { type CreateProduto } from '@/domain/protocols/module-common/produto/create-produto'
import { type CreateProdutoRequestDto } from '@/presentation/dtos/produto/create-produto-request.dto'
import { ProdutoController } from '@/presentation/controllers/produto-controller'
import { type ActivateProduto, type DeactivateProduto, type GetProduto, type SearchProduto, type UpdateProduto } from '@/domain/protocols/module-common/produto'
import { type UpdateProdutoRequestDto } from '@/presentation/dtos/produto/update-produto-request.dto'
import { faker } from '@faker-js/faker'
import { NotFoundError } from '@/domain/errors/not-found-error'

const mockRequestCreateDto = (): CreateProdutoRequestDto => {
  const props = mockProdutoProps({})
  delete props.id
  delete props.createdAt
  delete props.updatedAt
  delete props.deletedAt
  delete props.active
  return props
}
describe('ProdutoController', () => {
  const endpoint = '/produtos'
  let app: INestApplication
  let produtoId: number
  let mockCreateRequest: CreateProdutoRequestDto
  let mockUpdateRequest: UpdateProdutoRequestDto
  let createProdutoUsecaseStub: CreateProduto
  let getProdutoUsecaseStub: GetProduto
  let updateProdutoUsecaseStub: UpdateProduto
  let activateProdutoUsecaseStub: ActivateProduto
  let deactivateProdutoUsecaseStub: DeactivateProduto
  let searchProdutoUsecaseStub: SearchProduto

  beforeAll(async () => {
    createProdutoUsecaseStub = mockCreateProdutoUsecase()
    getProdutoUsecaseStub = mockgetProdutoUsecase()
    updateProdutoUsecaseStub = mockUpdateProdutoUsecase()
    activateProdutoUsecaseStub = mockActivateProdutoUsecase()
    deactivateProdutoUsecaseStub = mockDeactivateProdutoUsecase()
    searchProdutoUsecaseStub = mockSearchProdutoUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProdutoController],
      providers: [
        {
          provide: 'CreateProdutoUsecase',
          useValue: createProdutoUsecaseStub
        },
        {
          provide: 'GetProdutoUsecase',
          useValue: getProdutoUsecaseStub
        },
        {
          provide: 'UpdateProdutoUsecase',
          useValue: updateProdutoUsecaseStub
        },
        {
          provide: 'ActivateProdutoUsecase',
          useValue: activateProdutoUsecaseStub
        },
        {
          provide: 'DeactivateProdutoUsecase',
          useValue: deactivateProdutoUsecaseStub
        },
        {
          provide: 'SearchProdutoUsecase',
          useValue: searchProdutoUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })

  beforeEach(() => {
    produtoId = faker.number.int()
    mockCreateRequest = mockRequestCreateDto()
    mockUpdateRequest = mockCreateRequest
  })
  describe('/POST produto', () => {
    test('Should return 422 when invalid descricao is provided', async () => {
      const mockInvalidRequest = { ...mockCreateRequest, descricao: '' }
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
      jest.spyOn(createProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(mockCreateRequest)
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
  describe('/GET/:id produto', () => {
    test('Should return 404 if produto does not exist', async () => {
      jest.spyOn(getProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Produto not found using ID ${produtoId}`))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${produtoId}`)
        .expect(404)

      expect(response.body.message).toBe(`Produto not found using ID ${produtoId}`)
    })
    test('Should return bad request (400) when id is not a number', async () => {
      const produtoId = 'abc'

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${produtoId}`)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('should return internal server error (500) if an unexpected exception occurs', async () => {
      jest.spyOn(getProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${produtoId}`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 and the Produto when found', async () => {
      const mockProduto = mockOutputProduto()
      jest.spyOn(getProdutoUsecaseStub, 'execute').mockResolvedValueOnce(mockProduto)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockProduto.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockProduto.id)
      expect(response.body.data.descricao).toBe(mockProduto.descricao)
    })
    test('Should return 200 and the produto when found with updatedAt and deletedAt as null', async () => {
      const mockProduto = mockOutputProduto()
      mockProduto.updatedAt = null
      mockProduto.deletedAt = null

      jest.spyOn(getProdutoUsecaseStub, 'execute').mockResolvedValueOnce(mockProduto)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockProduto.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockProduto.id)
      expect(response.body.data.updatedAt).toBeNull()
      expect(response.body.data.deletedAt).toBeNull()
    })
    test('Should return 200 and the produto when found with updatedAt and deletedAt as Date', async () => {
      const mockProduto = mockOutputProduto()
      const now = new Date()
      mockProduto.updatedAt = now
      mockProduto.deletedAt = now

      jest.spyOn(getProdutoUsecaseStub, 'execute').mockResolvedValueOnce(mockProduto)

      const response = await request(app.getHttpServer())
        .get(`${endpoint}/${mockProduto.id}`)
        .expect(200)

      expect(response.body.data.id).toBe(mockProduto.id)
      expect(response.body.data.updatedAt).toBe(now.toISOString())
      expect(response.body.data.deletedAt).toBe(now.toISOString())
    })
  })
  describe('/PATCH produto/:id', () => {
    test('Should return 422 when invalid descricao is provided', async () => {
      const mockInvalidRequest = { ...mockUpdateRequest, descricao: '' }
      await request(app.getHttpServer())
        .post(endpoint)
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createDto = { descricao: 'Produto Teste', invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post(endpoint)
        .send(createDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return 404 when produto is not found', async () => {
      jest.spyOn(updateProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Produto not found using ID ${produtoId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${produtoId}`)
        .send(mockUpdateRequest)
        .expect(404)

      expect(response.body.message).toContain(`Produto not found using ID ${produtoId}`)
    })

    test('Should return bad request (400) when id is not a number', async () => {
      const produtoId = 'abc'

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${produtoId}`)
        .send(mockUpdateRequest)
        .expect(400)

      expect(response.body.message).toContain('Validation failed')
    })
    test('Should return 200 when produto is successfully updated', async () => {
      const mockProduto = mockOutputProduto()

      jest.spyOn(updateProdutoUsecaseStub, 'execute').mockResolvedValueOnce(mockProduto)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${mockProduto.id}`)
        .send(mockUpdateRequest)
        .expect(200)

      expect(updateProdutoUsecaseStub.execute).toHaveBeenCalledWith({ ...mockUpdateRequest, id: mockProduto.id })
      expect(response.body.data.id).toBe(mockProduto.id)
      expect(response.body.data.descricao).toBe(mockProduto.descricao)
    })
  })
  describe('/PATCH produto/:id/activate', () => {
    test('Should return 404 if produto is not found', async () => {
      jest.spyOn(activateProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Produto not found using ID ${produtoId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${produtoId}/activate`)
        .expect(404)

      expect(response.body.message).toBe(`Produto not found using ID ${produtoId}`)
    })

    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(activateProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${produtoId}/activate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })

    test('Should return 200 when produto is activated successfully', async () => {
      const mockProdutoOutput = mockOutputProduto()
      jest.spyOn(activateProdutoUsecaseStub, 'execute').mockResolvedValueOnce(mockProdutoOutput)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${produtoId}/activate`)
        .expect(200)

      expect(response.body.data.id).toBe(mockProdutoOutput.id)
      expect(activateProdutoUsecaseStub.execute).toHaveBeenCalledWith(produtoId)
    })
  })
  describe('/PATCH produto/:id/deactivate', () => {
    test('Should return 404 if produto is not found', async () => {
      jest.spyOn(deactivateProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new NotFoundError(`Produto not found using ID ${produtoId}`))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${produtoId}/deactivate`)
        .expect(404)

      expect(response.body.message).toBe(`Produto not found using ID ${produtoId}`)
    })
    test('Should return 500 if an unexpected error occurs', async () => {
      jest.spyOn(deactivateProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected'))

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${produtoId}/deactivate`)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should return 200 when produto is deactivated successfully', async () => {
      const mockProduto = mockOutputProduto()
      jest.spyOn(deactivateProdutoUsecaseStub, 'execute').mockResolvedValueOnce(mockProduto)

      const response = await request(app.getHttpServer())
        .patch(`${endpoint}/${produtoId}/deactivate`)
        .expect(200)

      expect(response.body.data.id).toBe(mockProduto.id)
      expect(deactivateProdutoUsecaseStub.execute).toHaveBeenCalledWith(produtoId)
    })
  })
  describe('/GET produto', () => {
    test('Should return 422 when query parameters are invalid', async () => {
      const invalidSearchQuery = { invalid_property: 'invalid_property' }

      const response = await request(app.getHttpServer())
        .get(endpoint)
        .query(invalidSearchQuery)
        .expect(422)

      expect(response.body.message).toEqual([
        'property invalid_property should not exist'
      ])
    })
    test('Should return 500 when an unexpected error occurs during search', async () => {
      const validSearchQuery = { filters: JSON.stringify({ descricao: 'Avis', ativo: 'true' }) }

      jest.spyOn(searchProdutoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .get(endpoint)
        .query(validSearchQuery)
        .expect(500)

      expect(response.body.message).toContain('Internal server error')
    })
    test('Should return 500 when an unexpected error if invalid json is provided', async () => {
      const response = await request(app.getHttpServer())
        .get(endpoint)
        .query({ filters: 'invalid_json' })
        .expect(400)

      expect(response.body.message).toContain('Invalid JSON format for filters')
    })
    test('Should search for produto successfully', async () => {
      const validSearchQuery = { filters: JSON.stringify({ descricao: 'Avis', ativo: 'true' }) }

      await request(app.getHttpServer())
        .get(endpoint)
        .query(validSearchQuery)
        .expect(200)
    })
  })
})
