# Novo Cadastro Econômico — Protótipo Angular Completo

Protótipo funcional para validação com a área do Cadastro Econômico. A aplicação usa apenas dados fictícios e não possui integração com STM, B-Cadastro, Receita Federal, CadSinc ou REDESIM.

## Como executar

### Opção mais simples no Windows

1. Extraia o ZIP.
2. Abra a pasta do projeto.
3. Execute `rodar.bat`.
4. Aguarde o `npm install` e o início do servidor.
5. Acesse `http://localhost:4200`.

### Pelo terminal

```bash
npm install
npm start
```

Requisito: Node.js 22.12 ou superior. A versão Node.js 22.14 informada durante a validação é compatível.

## Estrutura implementada

### Painel da Empresa

O Painel da Empresa é o primeiro hub funcional e possui duas opções grandes:

- **Visualizar uma empresa**: seleciona um cadastro e abre o resumo individual.
- **Consultas cadastrais**: reúne as antigas consultas cadastrais.

A antiga Consulta Unificada não aparece mais como item independente no menu.

### Cadastro Unificado

Todo acesso ao Cadastro Unificado passa pela tela de **Desbloqueio Judicial**. Os campos da tela são opcionais, mas a passagem é registrada para auditoria.

Depois da passagem, é possível navegar entre:

- Dados gerais;
- Endereço e correspondência;
- Contatos;
- Objeto social e atividades;
- Responsáveis;
- Integrantes;
- Área e funcionamento;
- Dados fiscais;
- Situação cadastral;
- Novos cadastros e casos especiais.

### Histórico e Quadro Societário

O hub possui acesso a:

- Histórico cadastral;
- Histórico de operações;
- Histórico do objeto social;
- Quadro societário;
- Auditoria judicial.

### Visão do contribuinte

A visão do contribuinte permite:

- Consultar os dados da empresa;
- Simular solicitação de recadastramento;
- Acompanhar recadastramento;
- Acessar a solicitação de benefício, marcada como em levantamento.

## Dados fictícios

O protótipo possui 12 empresas de exemplo, incluindo:

- empresa ativa;
- empresa suspensa;
- empresa baixada;
- associação com presidente e diretor;
- cooperativa;
- sociedade anônima com acionista;
- fundação;
- empresa temporária;
- filial/subunidade;
- empresas com e sem pendências.

As alterações ficam salvas no `localStorage` do navegador. O botão **Restaurar dados fictícios** no Dashboard retorna ao estado inicial.

## Regra para funcionalidades não detalhadas

Quando o comportamento antigo não foi informado, o protótipo exibe **Funcionalidade em levantamento**. Não foram criados campos, regras ou validações por suposição.

## Versão 2.1

Esta versão melhora o espaçamento do Painel da Empresa e integra o fluxo de desbloqueio judicial ao design claro da aplicação. O arquivo `CLAUDE.md` contém as regras que uma ferramenta de IA deve respeitar ao modificar o projeto.
