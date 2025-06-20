import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common'
import { ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreateLocalEstoque } from '@/domain/protocols/module-estoque/local-estoque/create-local-estoque'
import { type OutputLocalEstoque } from '@/domain/dtos/module-estoque/local-estoque-dtos'
import { LocalEstoquePresenter } from '@/presentation/presenters/local-estoque-presenter'
import { CreateLocalEstoqueRequestDto } from '@/presentation/dtos/local-estoque/create-local-estoque-request.dto'

@ApiTags('localestoque')
@Controller('localestoque')
export class LocalEstoqueController {
  @Inject('CreateLocalEstoqueUsecase')
  private readonly createLocalEstoque!: CreateLocalEstoque

  static LocalEstoqueToResponse (output: OutputLocalEstoque): LocalEstoquePresenter {
    return new LocalEstoquePresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Local estoque criado', type: LocalEstoquePresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateLocalEstoqueRequestDto): Promise<LocalEstoquePresenter> {
    const output = await this.createLocalEstoque.execute(dto)
    return LocalEstoqueController.LocalEstoqueToResponse(output)
  }
}
