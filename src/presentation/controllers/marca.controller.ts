import { Body, Controller, Get, HttpCode, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags, getSchemaPath } from '@nestjs/swagger'
import { CreateMarcaRequestDto } from '@/presentation/dtos/marca/create-marca-request.dto'
import { MarcaCollectionPresenter, MarcaPresenter } from '@/presentation/presenters/marca-presenter'
import { CreateMarca } from '@/domain/protocols/module-estoque/marca/create-marca'
import { type OutputMarca } from '@/domain/dtos/module-estoque/marca-dtos'
import { ActivateMarca, DeactivateMarca, GetMarca, type OutputPaginationMarca, SearchMarca, UpdateMarca } from '@/domain/protocols/module-estoque/marca'
import { UpdateMarcaRequestDto } from '@/presentation/dtos/marca/update-marca-request.dto'
import { SearchRequestDto } from '@/presentation/dtos/search.dto'

@ApiTags('marcas')
@Controller('marcas')
export class MarcaController {
  @Inject('CreateMarcaUsecase')
  private readonly createMarca!: CreateMarca

  @Inject('GetMarcaUsecase')
  private readonly getMarca!: GetMarca

  @Inject('UpdateMarcaUsecase')
  private readonly updateMarca!: UpdateMarca

  @Inject('ActivateMarcaUsecase')
  private readonly activateMarca!: ActivateMarca

  @Inject('DeactivateMarcaUsecase')
  private readonly deactivateMarca!: DeactivateMarca

  @Inject('SearchMarcaUsecase')
  private readonly searchMarca!: SearchMarca

  static MarcaToResponse (output: OutputMarca): MarcaPresenter {
    return new MarcaPresenter(output)
  }

  static SearchMarcaToResponse (output: OutputPaginationMarca): MarcaCollectionPresenter {
    return new MarcaCollectionPresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Marca criada', type: MarcaPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateMarcaRequestDto): Promise<MarcaPresenter> {
    const output = await this.createMarca.execute(dto)
    return MarcaController.MarcaToResponse(output)
  }

  @Get(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, required: true, description: 'ID da marca' })
  @ApiResponse({ status: 200, description: 'Marca encontrada', type: MarcaPresenter })
  @ApiResponse({ status: 404, description: 'Marca não encontrada' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async findById (@Param('id', ParseIntPipe) id: number): Promise<MarcaPresenter> {
    const output = await this.getMarca.execute(id)
    return MarcaController.MarcaToResponse(output)
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, description: 'ID da marca a ser atualizado' })
  @ApiResponse({ status: 200, description: 'Marca atualizada', type: MarcaPresenter })
  @ApiResponse({ status: 404, description: 'Marca não encontrada' })
  @ApiResponse({ status: 422, description: 'Dados inválidos enviados' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async update (
    @Param('id', ParseIntPipe) id: number,
      @Body() dto: UpdateMarcaRequestDto
  ): Promise<MarcaPresenter> {
    const output = await this.updateMarca.execute({ ...dto, id })
    return MarcaController.MarcaToResponse(output)
  }

  @Patch(':id/activate')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Marca ativada', type: MarcaPresenter })
  @ApiResponse({ status: 404, description: 'Marca não encontrada' })
  async activate (@Param('id') id: number): Promise<MarcaPresenter> {
    const output = await this.activateMarca.execute(id)
    return MarcaController.MarcaToResponse(output)
  }

  @Patch(':id/deactivate')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Marca inativada', type: MarcaPresenter })
  @ApiResponse({ status: 404, description: 'Marca não encontrada' })
  async deactivate (@Param('id') id: number): Promise<MarcaPresenter> {
    const output = await this.deactivateMarca.execute(id)
    return MarcaController.MarcaToResponse(output)
  }

  @ApiResponse({
    status: 200,
    description: 'Lista paginada de marcas',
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
          items: { $ref: getSchemaPath(MarcaPresenter) }
        }
      }
    }
  })
  @ApiResponse({ status: 422, description: 'Parâmetros de busca inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  @Get()
  async search (@Query() searchParams: SearchRequestDto): Promise<MarcaCollectionPresenter> {
    const output = await this.searchMarca.execute(searchParams)
    return MarcaController.SearchMarcaToResponse(output)
  }
}
