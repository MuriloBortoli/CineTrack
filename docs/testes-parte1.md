# Testes da Parte 1

Data da execução: 4 de dezembro de 2026.

| Caso | Resultado esperado | Resultado obtido | Status | Correção |
| --- | --- | --- | --- | --- |
| Adicionar um filme válido | O card aparece imediatamente, sem recarregar a página | Ao salvar "Matrix", o card apareceu e o contador passou de 6 para 7 filmes | Passou | Nenhuma |
| Enviar ano fora da faixa | O erro aparece na interface e nada é salvo | Com ano 1800, o sistema mostrou o alerta "Ano inválido", manteve o modal aberto e continuou com 6 cards | Passou | Nenhuma |
| Editar um filme | O card correto muda sem duplicar | "Matrix" mudou para "Matrix Reloaded"; o total permaneceu em 7 cards | Passou | Nenhuma |
| Remover e cancelar a confirmação | A confirmação pode ser cancelada e o filme continua na lista | Ao cancelar o diálogo de remoção, "Teste Persistencia" permaneceu na lista | Passou | Nenhuma |
| Busca + filtro de status juntos | A busca e o filtro combinam seus critérios | Com filtro "Assistido", busca "A" e ordenação por nota, apareceram apenas A Origem, O Auto da Compadecida, Cidade de Deus e Parasita | Passou | Nenhuma |
| Recarregar a página | Os dados persistem no `localStorage` | "Teste Persistencia" permaneceu após o recarregamento e o contador passou de 6 para 7 | Passou | Nenhuma |
| Esc e Cancelar fecham o modal | Os dois caminhos fecham o modal sem salvar | Escape fechou o modal; o botão Cancelar também fechou o modal | Passou | Nenhuma |
| Primeira visita | Limpar `cinetrack:filmes` carrega os 6 filmes canônicos | Após remover a chave e recarregar, voltaram exatamente 6 cards | Passou | Nenhuma |

## Teste adicional de ordenação

A ordenação por título mostrou a ordem alfabética correta com `localeCompare`; a ordenação por nota manteve os critérios de busca e filtro ativos. Trocar o filtro não desativa a opção de ordenação escolhida.
