# Novo Cadastro Econômico — instruções do projeto

## Objetivo
Este repositório contém um protótipo Angular navegável para validação com a área do Cadastro Econômico da SEMFAZ São Luís.

## Regras obrigatórias
- Não inventar regras de negócio, validações, campos ou efeitos não descritos no código, no escopo ou no pedido do usuário.
- Quando uma funcionalidade não estiver detalhada, manter a indicação **Em levantamento**.
- Usar somente dados fictícios. Nunca inserir dados reais de contribuintes, processos ou servidores.
- Preservar o padrão visual atual: fundo claro, azul como cor principal, cards brancos, bordas sutis e sombras leves.
- Manter componentes Angular standalone e as rotas existentes.
- Não remover telas ou capacidades antigas sem registrar seu destino na nova arquitetura.

## Fluxos principais
- O Painel da Empresa contém duas entradas: **Visualizar uma empresa** e **Consultas cadastrais**.
- A antiga Consulta Unificada está integrada ao Painel da Empresa e não deve voltar como item independente.
- Todo acesso ao Cadastro Unificado deve passar pelo Registro de Desbloqueio Judicial.
- Os campos do desbloqueio judicial são opcionais, mas a passagem deve ser registrada para auditoria.
- O Histórico deve preservar alterações, integrantes atuais e anteriores, datas de entrada e saída e auditoria judicial.

## Antes de concluir uma alteração
1. Verificar se a navegação continua funcionando.
2. Executar `npm run build`.
3. Não alterar dados fictícios existentes sem necessidade.
4. Resumir os arquivos modificados e o comportamento afetado.
