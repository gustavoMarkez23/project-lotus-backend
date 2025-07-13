import { type OutputProduto } from '@/domain/dtos/module-common/produto-dtos'
import { GetProduto, CreateProduto, UpdateProduto, ActivateProduto, DeactivateProduto, SearchProduto, type OutputPaginationProduto } from '@/domain/protocols/module-common/produto'
import { CreateProdutoRequestDto } from '@/presentation/dtos/produto/create-produto-request.dto'
import { ProdutoCollectionPresenter, ProdutoPresenter } from '@/presentation/presenters/produto-presenter'
import { Body, Controller, Get, HttpCode, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags, getSchemaPath } from '@nestjs/swagger'
import { UpdateProdutoRequestDto } from '@/presentation/dtos/produto/update-produto-request.dto'
import { SearchRequestDto } from '../dtos/search.dto'

@ApiTags('produtos')
@Controller('produtos')
export class ProdutoController {
  @Inject('CreateProdutoUsecase')
  private readonly createProduto!: CreateProduto

  @Inject('GetProdutoUsecase')
  private readonly getProduto!: GetProduto

  @Inject('UpdateProdutoUsecase')
  private readonly updateProduto!: UpdateProduto

  @Inject('ActivateProdutoUsecase')
  private readonly activateProduto!: ActivateProduto

  @Inject('DeactivateProdutoUsecase')
  private readonly deactivateProduto!: DeactivateProduto

  @Inject('SearchProdutoUsecase')
  private readonly searchProduto!: SearchProduto

  static ProdutoToResponse (output: OutputProduto): ProdutoPresenter {
    return new ProdutoPresenter(output)
  }

  static SearchProdutoToResponse (output: OutputPaginationProduto): ProdutoCollectionPresenter {
    return new ProdutoCollectionPresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Produto criado', type: ProdutoPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateProdutoRequestDto): Promise<ProdutoPresenter> {
    const output = await this.createProduto.execute(dto)
    return ProdutoController.ProdutoToResponse(output)
  }

  @Get(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, required: true, description: 'ID do produto' })
  @ApiResponse({ status: 200, description: 'Produto encontrado', type: ProdutoPresenter })
  @ApiResponse({ status: 404, description: 'Produto não encontrado' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async findById (@Param('id', ParseIntPipe) id: number): Promise<ProdutoPresenter> {
    const output = await this.getProduto.execute(id)
    return ProdutoController.ProdutoToResponse(output)
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, description: 'ID da Produto a ser atualizado' })
  @ApiResponse({ status: 200, description: 'Produto atualizado', type: ProdutoPresenter })
  @ApiResponse({ status: 404, description: 'Produto não encontrado' })
  @ApiResponse({ status: 422, description: 'Dados inválidos enviados' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async update (
    @Param('id', ParseIntPipe) id: number,
      @Body() dto: UpdateProdutoRequestDto
  ): Promise<ProdutoPresenter> {
    const output = await this.updateProduto.execute({ ...dto, id })
    return ProdutoController.ProdutoToResponse(output)
  }

  @Patch(':id/activate')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Produto ativado', type: ProdutoPresenter })
  @ApiResponse({ status: 404, description: 'Produto não encontrado' })
  async activate (@Param('id', ParseIntPipe) id: number): Promise<ProdutoPresenter> {
    const output = await this.activateProduto.execute(id)
    return ProdutoController.ProdutoToResponse(output)
  }

  @Patch(':id/deactivate')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Produto inativado', type: ProdutoPresenter })
  @ApiResponse({ status: 404, description: 'Produto não encontrado' })
  async deactivate (@Param('id', ParseIntPipe) id: number): Promise<ProdutoPresenter> {
    const output = await this.deactivateProduto.execute(id)
    return ProdutoController.ProdutoToResponse(output)
  }

  @ApiResponse({
    status: 200,
    description: 'Lista paginada de produtos',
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
          items: { $ref: getSchemaPath(ProdutoPresenter) }
        }
      }
    }
  })
  @ApiResponse({ status: 422, description: 'Parâmetros de busca inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  @Get()
  async search (@Query() searchParams: SearchRequestDto): Promise<ProdutoCollectionPresenter> {
    const output = await this.searchProduto.execute(searchParams)
    return ProdutoController.SearchProdutoToResponse(output)
  }
}
