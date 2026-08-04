# Escopo de rotas implementadas

## Painel da Empresa

- `/painel`
- `/painel/visualizar-empresa`
- `/painel/consultas`
- `/painel/consultas/:tipo`
- `/painel/empresa/:id`
- `/painel/empresa/:id/:capacidade`

Capacidades do painel: credenciamento, situação cadastral e fiscal, pendências, ocorrências, regimes, vínculos, recadastramento e benefícios.

## Cadastro Unificado

- `/cadastro-unificado/desbloqueio`
- `/cadastro-unificado/empresa/:id/:secao`
- `/cadastro-unificado/especial/:tipo`

O guard de rota redireciona acessos diretos ao Cadastro Unificado para o desbloqueio judicial quando não há passagem registrada na sessão atual.

## Histórico e Quadro Societário

- `/historico`
- `/historico/empresa/:id/cadastro`
- `/historico/empresa/:id/operacoes`
- `/historico/empresa/:id/objeto-social`
- `/historico/empresa/:id/quadro-societario`
- `/historico/empresa/:id/auditoria-judicial`

## Contribuinte

- `/contribuinte/empresa/:id`
- `/contribuinte/empresa/:id/recadastramento/solicitar`
- `/contribuinte/empresa/:id/recadastramento/acompanhar`
- `/contribuinte/empresa/:id/beneficios`

## Configurações

- `/configuracoes/:tipo`

As nove capacidades antigas de configuração estão disponíveis como caminhos de levantamento funcional.
