import * as request from 'supertest'
import { type INestApplication } from '@nestjs/common'
import { Test, type TestingModule } from '@nestjs/testing'
import { mockCreateGrupoUsecase, mockgetGrupoUsecase } from '@/application/mocks'
import { applyGlobalConfig } from '@/global-config'
import { mockOutputGrupo } from '@/domain/mocks'
import { type CreateGrupo } from '@/domain/protocols/module-estoque/grupo/create-grupo'
import { GrupoController } from '@/presentation/controllers/grupo.controller'
import { type GetGrupo } from '@/domain/protocols/module-estoque/grupo/get-grupo'

describe('GrupoController', () => {
  let app: INestApplication
  let createGrupoUsecaseStub: CreateGrupo
  let getGrupoUsecaseStub: GetGrupo

  beforeAll(async () => {
    createGrupoUsecaseStub = mockCreateGrupoUsecase()
    getGrupoUsecaseStub = mockgetGrupoUsecase()
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GrupoController],
      providers: [
        {
          provide: 'CreateGrupoUsecase',
          useValue: createGrupoUsecaseStub
        },
        {
          provide: 'GetGrupoUsecase',
          useValue: getGrupoUsecaseStub
        }
      ]
    }).compile()
    app = module.createNestApplication()
    app.useLogger(false)

    applyGlobalConfig(app)
    await app.init()
  })
  describe('/POST grupos', () => {
    test('Should return 422 when invalid data is provided', async () => {
      const mockInvalidRequest = { descricao: '' }
      await request(app.getHttpServer())
        .post('/grupos')
        .send(mockInvalidRequest)
        .expect(422)
    })
    test('Should return 422 when non-allowed fields are sent', async () => {
      const createDto = { descricao: 'Grupo Teste', invalidField: 'not allowed' }

      const response = await request(app.getHttpServer())
        .post('/grupos')
        .send(createDto)
        .expect(422)

      expect(response.body.message).toContain('property invalidField should not exist')
    })
    test('Should return internal server error (500) if an unexpected exception occurs', async () => {
      const createDto = { descricao: 'Grupo Teste' }

      jest.spyOn(createGrupoUsecaseStub, 'execute').mockRejectedValueOnce(new Error('Unexpected error'))

      const response = await request(app.getHttpServer())
        .post('/grupos')
        .send(createDto)
        .expect(500)

      expect(response.body.message).toBe('Internal server error')
    })
    test('Should create a new grupo with success', async () => {
      const mockGrupoOutput = mockOutputGrupo()
      const createGrupoDto = { descricao: mockGrupoOutput.descricao }

      await request(app.getHttpServer())
        .post('/grupos')
        .send(createGrupoDto)
        .expect(201)

      expect(createGrupoUsecaseStub.execute).toHaveBeenCalledWith(createGrupoDto)
    })
  })
})
