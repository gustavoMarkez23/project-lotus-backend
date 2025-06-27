🚩 Casos de uso fundamentais para o módulo de compras:
🔹 1. Criar Compra
Cria uma compra em estado de "Orçamento", adicionando os dados principais, como natureza de operação, data da compra, método de pagamento e (opcionalmente) os itens iniciais.

✔️ Fluxo:

Valida os dados.

Salva a compra no estado "ORCAMENTO".

🔹 2. Adicionar Item na Compra
Permite incluir produtos na compra enquanto ela está em orçamento.

✔️ Regras:

Só pode adicionar itens se a compra estiver em ORCAMENTO.

Se o item já existir, atualiza a quantidade e/ou valor unitário.

🔹 3. Atualizar Item da Compra
Permite alterar quantidade e valor unitário de um item existente na compra.

✔️ Valida:

Se o item existe.

Se a compra está no estado ORCAMENTO.

🔹 4. Remover Item da Compra
Remove um item específico da compra.

✔️ Regra:

Apenas se a compra estiver em ORCAMENTO.

🔹 5. Finalizar Compra
Fecha a compra, tornando-a FINALIZADA.

✔️ Valida:

Só pode finalizar se:

Estiver em ORCAMENTO.

Houver ao menos 1 item.

O valor total for maior que zero.

🔹 6. Cancelar Compra
Cancela uma compra ainda em orçamento, mudando seu estado para CANCELADA.

✔️ Só pode ser cancelada se:

Estiver no estado ORCAMENTO.

🔹 7. Listar Compras
Consulta paginada das compras, podendo filtrar por:

Período de data da compra.

Situação (ORCAMENTO, FINALIZADA, CANCELADA).

Método de pagamento.

Natureza de operação.

Status (ativo/inativo).

🔹 8. Obter Compra por ID
Retorna os dados completos de uma compra, incluindo os itens.

🔹 9. Atualizar Dados da Compra
Permite atualizar dados como:

Natureza da operação.

Data da compra.

Método de pagamento.

Despesas adicionais (frete, outras despesas, desconto).

✔️ Só se a compra estiver em ORCAMENTO.

🔹 10. Ativar Compra
Reativa uma compra inativa (soft-delete).

🔹 11. Inativar Compra (Soft Delete)
Marca a compra como inativa, sem apagar do banco.

🔥 Casos de uso derivados ou auxiliares (não obrigatórios, mas recomendados):
Validar estoque na compra (se você fizer integração com estoque no momento da compra).

Gerar relatórios de compras por período, por fornecedor, por produto.

Importar XML de nota fiscal e gerar uma compra automaticamente (recurso muito usado no varejo).

Duplicar compra, para agilizar pedidos recorrentes.

Gerenciar aprovação de compras, caso sua operação exija aprovação antes de finalizar.

🏗️ Sugestão de estrutura para os casos de uso (Clean Architecture)
Por exemplo, para "Criar Compra":

plaintext
Copy
Edit
application/use-cases/module-estoque/compra/create-compra.use-case.ts
E assim por diante:

plaintext
Copy
Edit
- create-compra.use-case.ts
- add-item-to-compra.use-case.ts
- update-item-of-compra.use-case.ts
- remove-item-from-compra.use-case.ts
- finalizar-compra.use-case.ts
- cancelar-compra.use-case.ts
- get-compra-by-id.use-case.ts
- list-compras.use-case.ts
- update-compra.use-case.ts
- activate-compra.use-case.ts
- deactivate-compra.use-case.ts
💡 Resumo dos casos obrigatórios:
🔸 create

🔸 addItem

🔸 updateItem

🔸 removeItem

🔸 finalizar

🔸 cancelar

🔸 list

🔸 getById

🔸 updateCompra

🔸 activate

🔸 deactivate


🔷 Estoque
Aggregate Root.

Representa o estado atual de um produto em determinado local.

Detém as regras de negócio relacionadas a saldo:

Não permitir saldo negativo (se sua regra assim definir).

Restringir movimentações inválidas.

Calcular saldo.

Controlar transferências entre locais.

✔️ Responsável por garantir a integridade do saldo.

🔶 LancamentoEstoque (Log)
Não é um Aggregate Root.

Não controla o estado, não possui regras que mudam o saldo diretamente.

Finalidade: rastrear e auditar todas as movimentações de estoque.

Pode ser criado sempre que uma operação em Estoque ocorre (Entrada, Saída, Ajuste, etc.).

Nunca é atualizado nem excluído (seguindo padrão de logs/auditoria).

✔️ 100% event sourcing-like, mas só para rastreabilidade.

🏛️ ✔️ Resumo das responsabilidades:
Entidade	Papel no domínio	Aggregate Root	Observações
LocalEstoque	Localização física ou lógica	❌	CRUD simples, usado em composição
Estoque	Controle de saldo	✅	Detém regras, garante integridade
LancamentoEstoque	Log de movimentações	❌	Registro imutável, histórico, rastreabilidade

🔥 ✔️ Arquitetura limpa + DDD correta seria:
EstoqueEntity (Aggregate Root):

Métodos:

entrada(quantidade)

saida(quantidade)

ajustar(quantidade)

transferir(quantidade, destino: LocalEstoque)

Toda vez que um desses métodos é executado, cria-se um LancamentoEstoque, mas o próprio Estoque não precisa conhecer essa entidade — isso é responsabilidade de um Domain Service ou do próprio UseCase.



import { Entity } from '@/domain/entities/module-common/entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { InvalidOperationError } from '@/domain/errors/invalid-operation-error'
import { EstoqueValidatorFactory } from '@/domain/validators/estoque-validator'

export type EstoqueProps = {
  id?: number | null
  idProduto: number
  idLocalEstoque: number
  quantidade: number
  active?: boolean
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
}

export class EstoqueEntity extends Entity<EstoqueProps> {
  constructor (protected readonly props: EstoqueProps) {
    super(props)
    EstoqueEntity.validate(props)
    this.props.quantidade = this.props.quantidade ?? 0
    this.props.active = this.props.active ?? true
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
  }

  entrada (quantidade: number): void {
    if (quantidade <= 0) {
      throw new InvalidOperationError('Quantidade de entrada deve ser maior que zero')
    }
    this.props.quantidade += quantidade
    this.setUpdateAt()
  }

  saida (quantidade: number): void {
    if (quantidade <= 0) {
      throw new InvalidOperationError('Quantidade de saída deve ser maior que zero')
    }
    if (this.props.quantidade < quantidade) {
      throw new InvalidOperationError('Estoque insuficiente para realizar a saída')
    }
    this.props.quantidade -= quantidade
    this.setUpdateAt()
  }

  ajustar (quantidade: number): void {
    if (quantidade < 0) {
      throw new InvalidOperationError('Ajuste não pode resultar em saldo negativo')
    }
    this.props.quantidade = quantidade
    this.setUpdateAt()
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get idProduto (): number {
    return this.props.idProduto
  }

  get idLocalEstoque (): number {
    return this.props.idLocalEstoque
  }

  get quantidade (): number {
    return this.props.quantidade
  }

  private set quantidade (value: number) {
    this.props.quantidade = value
  }

  get active (): boolean {
    return this.props.active!
  }

  private set active (value: boolean) {
    this.props.active = value
  }

  get createdAt (): Date {
    return this.props.createdAt!
  }

  get updatedAt (): Date {
    return this.props.updatedAt!
  }

  private set deletedAt (value: Date | null) {
    this.props.deletedAt = value
  }

  get deletedAt (): Date | null {
    return this.props.deletedAt ?? null
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
  }

  activate (): void {
    this.setUpdateAt()
    EstoqueEntity.validate({ ...this.props, active: true, deletedAt: null })
    this.active = true
    this.deletedAt = null
  }

  inactive (): void {
    this.setUpdateAt()
    EstoqueEntity.validate({ ...this.props, active: false, deletedAt: new Date() })
    this.active = false
    this.deletedAt = new Date()
  }

  static validate (props: EstoqueProps): void {
    const validator = EstoqueValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}


import { Entity } from '@/domain/entities/module-common/entity'
import { EntityValidationError } from '@/domain/errors/validation-error'
import { LocalEstoqueValidatorFactory } from '@/domain/validators/local-estoque-validator'

export type LocalEstoqueProps = {
  id?: number | null
  descricao: string
  active?: boolean
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date | null
}

export class LocalEstoqueEntity extends Entity<LocalEstoqueProps> {
  constructor (protected readonly props: LocalEstoqueProps) {
    super(props)
    LocalEstoqueEntity.validate(props)
    this.props.active = this.props.active ?? true
    this.props.createdAt = this.props.createdAt ?? new Date()
    this.props.updatedAt = this.props.updatedAt ?? new Date()
  }

  activate (): void {
    this.setUpdateAt()
    LocalEstoqueEntity.validate({ ...this.props, active: true, deletedAt: null })
    this.active = true
    this.deletedAt = null
  }

  inactive (): void {
    this.setUpdateAt()
    LocalEstoqueEntity.validate({ ...this.props, active: false, deletedAt: new Date() })
    this.active = false
    this.deletedAt = new Date()
  }

  private setUpdateAt (): void {
    this.props.updatedAt = new Date()
  }

  get id (): number | null {
    return this.props.id ?? null
  }

  get descricao (): string {
    return this.props.descricao
  }

  get active (): boolean {
    return this.props.active!
  }

  private set active (value: boolean) {
    this.props.active = value
  }

  get createdAt (): Date {
    return this.props.createdAt!
  }

  get updatedAt (): Date {
    return this.props.updatedAt!
  }

  private set deletedAt (value: Date | null) {
    this.props.deletedAt = value
  }

  get deletedAt (): Date | null {
    return this.props.deletedAt ?? null
  }

  static validate (props: LocalEstoqueProps): void {
    const validator = LocalEstoqueValidatorFactory()
    const isValid = validator.validate(props)
    if (!isValid) {
      const errors = validator.errors!
      throw new EntityValidationError(errors)
    }
  }
}