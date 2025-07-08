import { Body, Controller, Get, HttpCode, Inject, Param, Patch, Post, Query } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags, getSchemaPath } from '@nestjs/swagger'
import { CreateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida/create-unidade-medida'
import { type OutputUnidadeMedida } from '@/domain/dtos/module-estoque/unidade-medida-dtos'
import { UnidadeMedidaCollectionPresenter, UnidadeMedidaPresenter } from '@/presentation/presenters/unidade-medida-presenter'
import { CreateUnidadeMedidaRequestDto } from '@/presentation/dtos/unidade-medida/create-unidade-medida-request.dto'
import { ActivateUnidadeMedida, DeactivateUnidadeMedida, GetUnidadeMedida, type OutputPaginationUnidadeMedida, SearchUnidadeMedida, UpdateUnidadeMedida } from '@/domain/protocols/module-estoque/unidade-medida'
import { UpdateUnidadeMedidaRequestDto } from '@/presentation/dtos/unidade-medida/update-unidade-medida-request.dto'
import { SearchRequestDto } from '@/presentation/dtos/search.dto'

@ApiTags('unidademedidas')
@Controller('unidademedidas')
export class UnidadeMedidaController {
  @Inject('CreateUnidadeMedidaUsecase')
  private readonly createUnidadeMedida!: CreateUnidadeMedida

  @Inject('GetUnidadeMedidaUsecase')
  private readonly getUnidadeMedida!: GetUnidadeMedida

  @Inject('UpdateUnidadeMedidaUsecase')
  private readonly updateUnidadeMedida!: UpdateUnidadeMedida

  @Inject('ActivateUnidadeMedidaUsecase')
  private readonly activateUnidadeMedida!: ActivateUnidadeMedida

  @Inject('DeactivateUnidadeMedidaUsecase')
  private readonly deactivateUnidadeMedida!: DeactivateUnidadeMedida

  @Inject('SearchUnidadeMedidaUsecase')
  private readonly searchUnidadeMedida!: SearchUnidadeMedida

  static UnidadeMedidaToResponse (output: OutputUnidadeMedida): UnidadeMedidaPresenter {
    return new UnidadeMedidaPresenter(output)
  }

  static SearchUnidadeMedidaToResponse (output: OutputPaginationUnidadeMedida): UnidadeMedidaCollectionPresenter {
    return new UnidadeMedidaCollectionPresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Unidade medida criada', type: UnidadeMedidaPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateUnidadeMedidaRequestDto): Promise<UnidadeMedidaPresenter> {
    const output = await this.createUnidadeMedida.execute(dto)
    return UnidadeMedidaController.UnidadeMedidaToResponse(output)
  }

  @Get(':codigo')
  @HttpCode(200)
  @ApiParam({ name: 'codigo', type: Number, required: true, description: 'CODIGO da unidade de medida' })
  @ApiResponse({ status: 200, description: 'Unidade medida encontrada', type: UnidadeMedidaPresenter })
  @ApiResponse({ status: 404, description: 'Unidade medida não encontrada' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async findById (@Param('codigo') codigo: string): Promise<UnidadeMedidaPresenter> {
    const output = await this.getUnidadeMedida.execute(codigo)
    return UnidadeMedidaController.UnidadeMedidaToResponse(output)
  }

  @Patch(':codigo')
  @HttpCode(200)
  @ApiParam({ name: 'codigo', type: Number, description: 'CODIGO da unidade de medida' })
  @ApiResponse({ status: 200, description: 'Unidade medida atualizada', type: UnidadeMedidaPresenter })
  @ApiResponse({ status: 404, description: 'Unidade medida não encontrada' })
  @ApiResponse({ status: 422, description: 'Dados inválidos enviados' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async update (
    @Param('codigo') codigo: string,
      @Body() dto: UpdateUnidadeMedidaRequestDto
  ): Promise<UnidadeMedidaPresenter> {
    const output = await this.updateUnidadeMedida.execute({ ...dto, codigo })
    return UnidadeMedidaController.UnidadeMedidaToResponse(output)
  }

  @Patch(':codigo/activate')
  @HttpCode(200)
  @ApiParam({ name: 'codigo', type: Number })
  @ApiResponse({ status: 200, description: 'Unidade medida ativada', type: UnidadeMedidaPresenter })
  @ApiResponse({ status: 404, description: 'Unidade medida não encontrada' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async activate (@Param('codigo') codigo: string): Promise<UnidadeMedidaPresenter> {
    const output = await this.activateUnidadeMedida.execute(codigo)
    return UnidadeMedidaController.UnidadeMedidaToResponse(output)
  }

  @Patch(':codigo/deactivate')
  @HttpCode(200)
  @ApiParam({ name: 'codigo', type: Number })
  @ApiResponse({ status: 200, description: 'Unidade medida inativada', type: UnidadeMedidaPresenter })
  @ApiResponse({ status: 404, description: 'Unidade medida não encontrada' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async deactivate (@Param('codigo') codigo: string): Promise<UnidadeMedidaPresenter> {
    const output = await this.deactivateUnidadeMedida.execute(codigo)
    return UnidadeMedidaController.UnidadeMedidaToResponse(output)
  }

  @ApiResponse({
    status: 200,
    description: 'Lista paginada de unidade medida',
    schema: {
      type: 'object',
      properties: {
        meta: {
          type: 'object',
          properties: {
            total: { type: 'number' },
            currentPage: { type: 'number' },
            lastPage: { type: 'number' },
            perPage: { type: 'number' }
          }
        },
        data: {
          type: 'array',
          items: { $ref: getSchemaPath(UnidadeMedidaPresenter) }
        }
      }
    }
  })
  @ApiResponse({ status: 422, description: 'Parâmetros de busca inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  @Get()
  async search (@Query() searchParams: SearchRequestDto): Promise<UnidadeMedidaCollectionPresenter> {
    const output = await this.searchUnidadeMedida.execute(searchParams)
    return UnidadeMedidaController.SearchUnidadeMedidaToResponse(output)
  }
}
