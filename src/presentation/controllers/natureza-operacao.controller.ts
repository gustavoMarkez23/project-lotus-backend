import { Body, Controller, Get, HttpCode, Inject, Param, ParseIntPipe, Patch, Post } from '@nestjs/common'
import { ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger'
import { CreateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/create-natureza-operacao'
import { type OutputNaturezaOperacao } from '@/domain/dtos/module-common/natureza-operacao-dtos'
import { CreateNaturezaOperacaoRequestDto } from '@/presentation/dtos/natureza-operacao/create-natureza-operacao-request.dto'
import { NaturezaOperacaoPresenter } from '@/presentation/presenters/natureza-operacao-presenter'
import { GetNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/get-natureza-operacao'
import { UpdateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/update-natureza-operacao'
import { ActivateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/activate-natureza-operacao'
import { DeactivateNaturezaOperacao } from '@/domain/protocols/module-common/natureza-operacao/deactivate-natureza-operacao'
import { UpdateNaturezaOperacaoRequestDto } from '../dtos/natureza-operacao/update-natureza-operacao-request.dto'

@ApiTags('naturezaoperacao')
@Controller('naturezaoperacao')
export class NaturezaOperacaoController {
  @Inject('CreateNaturezaOperacaoUsecase')
  private readonly createNaturezaOperacao!: CreateNaturezaOperacao

  @Inject('GetNaturezaOperacaoUsecase')
  private readonly getNaturezaOperacao!: GetNaturezaOperacao

  @Inject('UpdateNaturezaOperacaoUsecase')
  private readonly updateNaturezaOperacao!: UpdateNaturezaOperacao

  @Inject('ActivateNaturezaOperacaoUsecase')
  private readonly activateNaturezaOperacao!: ActivateNaturezaOperacao

  @Inject('DeactivateNaturezaOperacaoUsecase')
  private readonly deactivateNaturezaOperacao!: DeactivateNaturezaOperacao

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

  @Get(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, required: true, description: 'ID da natureza de operação' })
  @ApiResponse({ status: 200, description: 'Natureza de operação encontrada', type: NaturezaOperacaoPresenter })
  @ApiResponse({ status: 404, description: 'Natureza de operação não encontrada' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async findById (@Param('id', ParseIntPipe) id: number): Promise<NaturezaOperacaoPresenter> {
    const output = await this.getNaturezaOperacao.execute(id)
    return NaturezaOperacaoController.NaturezaOperacaoToResponse(output)
  }

  @Patch(':id')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number, description: 'ID da natureza de operação a ser atualizada' })
  @ApiResponse({ status: 200, description: 'Natureza de operação atualizada', type: NaturezaOperacaoPresenter })
  @ApiResponse({ status: 404, description: 'Natureza de operação não encontrada' })
  @ApiResponse({ status: 422, description: 'Dados inválidos enviados' })
  @ApiResponse({ status: 500, description: 'Erro interno do servidor' })
  async update (
    @Param('id', ParseIntPipe) id: number,
      @Body() dto: UpdateNaturezaOperacaoRequestDto
  ): Promise<NaturezaOperacaoPresenter> {
    const output = await this.updateNaturezaOperacao.execute({ ...dto, id })
    return NaturezaOperacaoController.NaturezaOperacaoToResponse(output)
  }

  @Patch(':id/activate')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Natureza de operação ativada', type: NaturezaOperacaoPresenter })
  @ApiResponse({ status: 404, description: 'Natureza de operação não encontrada' })
  async activate (@Param('id', ParseIntPipe) id: number): Promise<NaturezaOperacaoPresenter> {
    const output = await this.activateNaturezaOperacao.execute(id)
    return NaturezaOperacaoController.NaturezaOperacaoToResponse(output)
  }

  @Patch(':id/deactivate')
  @HttpCode(200)
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Natureza de operação inativada', type: NaturezaOperacaoPresenter })
  @ApiResponse({ status: 404, description: 'Natureza de operação não encontrada' })
  async deactivate (@Param('id', ParseIntPipe) id: number): Promise<NaturezaOperacaoPresenter> {
    const output = await this.deactivateNaturezaOperacao.execute(id)
    return NaturezaOperacaoController.NaturezaOperacaoToResponse(output)
  }
}
