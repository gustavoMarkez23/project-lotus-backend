import { type OutputProduto } from '@/domain/dtos/module-common/produto-dtos'
import { CreateProduto } from '@/domain/protocols/module-common/produto/create-produto'
import { CreateProdutoRequestDto } from '@/presentation/dtos/produto/create-produto-request.dto'
import { ProdutoPresenter } from '@/presentation/presenters/produto-presenter'
import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common'
import { ApiResponse, ApiTags } from '@nestjs/swagger'

@ApiTags('produtos')
@Controller('produtos')
export class ProdutoController {
  @Inject('CreateProdutoUsecase')
  private readonly createProduto!: CreateProduto

  static ProdutoToResponse (output: OutputProduto): ProdutoPresenter {
    return new ProdutoPresenter(output)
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
}
