import { Body, Controller, HttpCode, Inject, Post } from '@nestjs/common'
import { ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/create-natureza-operacao'
import { type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { CreateNaturezaOperacaoRequestDto } from '@/presentation/dtos/natureza-operacao/create-natureza-operacao-request.dto'
import { NaturezaOperacaoPresenter } from '@/presentation/presenters/natureza-operacao-presenter'

@ApiTags('naturezaoperacao')
@Controller('naturezaoperacao')
export class NaturezaOperacaoController {
  @Inject('CreateNaturezaOperacaoUsecase')
  private readonly createNaturezaOperacao!: CreateNaturezaOperacao

  static NaturezaOperacaoToResponse (output: OutputNaturezaOperacao): NaturezaOperacaoPresenter {
    return new NaturezaOperacaoPresenter(output)
  }

  @Post()
  @HttpCode(201)
  @ApiResponse({ status: 201, description: 'Natureza de operação criada', type: NaturezaOperacaoPresenter })
  @ApiResponse({ status: 422, description: 'Corpo da requisição com dados inválidos' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async create (@Body() dto: CreateNaturezaOperacaoRequestDto): Promise<NaturezaOperacaoPresenter> {
    const output = await this.createNaturezaOperacao.execute(dto)
    return NaturezaOperacaoController.NaturezaOperacaoToResponse(output)
  }
}
