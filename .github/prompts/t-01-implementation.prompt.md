---
mode: agent
description: 'Implementa a tarefa T-01: fundação React + Vite com TypeScript strict.'
---

# Prompt de Implementação — T-01

Você é o **Coding Agent** do projeto SDD Weather App. Implemente somente a
tarefa `T-01 — Configurar Vite e TypeScript` do backlog.

## Contexto

O projeto é uma aplicação client-side de previsão do tempo em React + Vite,
escrita em TypeScript strict. A especificação e o plano técnico já foram
aprovados e estão em:

- `specs/weather-app-spec.md`
- `plans/weather-app-plan.md`
- `tasks/weather-app-tasks.md`

A pasta `src/` está atualmente vazia. Esta tarefa é a fundação para as próximas
tarefas; não implemente ainda a lógica meteorológica, os services ou a UI do
Weather App.

## Tarefa

**ID:** T-01  
**Título:** Configurar Vite e TypeScript  
**Tipo:** Infra  
**Dependências:** Nenhuma  
**Descrição:** Configurar React + Vite, TypeScript strict e scripts de
desenvolvimento e build.

## Escopo

1. Configure a aplicação para usar React com Vite.
2. Habilite TypeScript strict de forma explícita.
3. Garanta que o entrypoint mínimo da aplicação possa ser compilado e servido
   pelo Vite, sem adicionar funcionalidades do domínio.
4. Adicione ou ajuste somente os scripts necessários para `pnpm dev` e
   `pnpm build`.
5. Preserve o uso de `pnpm` como gerenciador de pacotes e as convenções de
   identificadores em inglês.

## Critérios de aceite

- `pnpm dev` inicia o servidor Vite sem erro de configuração.
- `pnpm build` conclui com código de saída zero.
- O projeto possui configuração TypeScript válida com `strict: true` efetivo.
- O build compila o entrypoint mínimo React/TypeScript sem erros de tipo.
- A solução não adiciona acesso à API Open-Meteo, componentes de clima, hook,
  lógica de conversão, estilos de domínio ou testes de outras tarefas.

## Arquivos prováveis

- `package.json`
- `tsconfig.json`
- `index.html`
- `src/main.tsx`
- `src/App.tsx`
- `vite.config.ts`, somente se necessário para a configuração mínima

Não crie arquivos de configuração de lint, Vitest, Playwright ou Tailwind nesta
tarefa; eles pertencem à T-02 e T-03.

## Orientações de implementação

- Inspecione primeiro os arquivos existentes e preserve configurações válidas.
- Use dependências compatíveis com a versão já declarada no projeto; não troque
  o gerenciador de pacotes.
- Mantenha o entrypoint mínimo e tipado. Uma tela provisória simples é aceitável
  apenas para provar que o build React funciona.
- Não use `any` nem desabilite verificações do TypeScript para fazer o build
  passar.
- Não faça alterações não relacionadas nem commit.

## Validação obrigatória

Execute, nesta ordem:

1. `pnpm dev` e confirme que o servidor inicia; encerre-o após a verificação.
2. `pnpm build`.
3. `pnpm exec tsc --noEmit` ou o comando equivalente já definido pelo projeto.

Se alguma validação falhar, corrija apenas problemas dentro do escopo da T-01
e execute novamente. Ao finalizar, informe os arquivos alterados, os comandos
executados e seus resultados, além de qualquer limitação encontrada.