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

