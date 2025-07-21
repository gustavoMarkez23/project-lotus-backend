import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common'
import { ApiResponse, ApiTags } from '@nestjs/swagger'
import { type OutputCompra } from '@/domain/dtos/module-estoque/compra-dtos'
import { CreateCompra } from '@/domain/protocols/module-estoque/compra'
import { CompraPresenter } from '@/presentation/presenters/compra.presenter'
import { CreateCompraRequestDto } from '@/presentation/dtos/compra/compra-request.dto'

@ApiTags('compras')
@Controller('compras')
export class CompraController {
  @Inject('CreateCompraUsecase')
  private readonly createCompra!: CreateCompra

  static CompraToResponse (output: OutputCompra): CompraPresenter {
    return new CompraPresenter(output)
  }

  // static SearchCompraToResponse (output: OutputPaginationCompra): CompraCollectionPresenter {
  //   return new CompraCollectionPresenter(output)
  // }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Compra criada', type: CompraPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateCompraRequestDto): Promise<CompraPresenter> {
    const output = await this.createCompra.execute(dto)
    return CompraController.CompraToResponse(output)
  }
}
