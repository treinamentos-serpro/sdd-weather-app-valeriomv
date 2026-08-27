# Backlog de Implementação — Weather App

Backlog derivado de `plans/weather-app-plan.md` e rastreável à
`specs/weather-app-spec.md`. A ordem é: tipos, funções puras, services, hook,
componentes, integração, testes e hardening.

## Rastreabilidade dos requisitos funcionais

| Requisito | Tarefas de implementação | Tarefas de teste | Cobertura |
| --- | --- | --- | --- |
| RF01 — Buscar cidades | T-10, T-15, T-19, T-27 | T-30, T-34, T-35 | Coberto |
| RF02 — Selecionar uma cidade | T-04, T-10, T-11, T-16, T-20, T-27 | T-30, T-34 | Coberto |
| RF03 — Exibir clima atual | T-08, T-13, T-16, T-22, T-27 | T-30, T-34 | Coberto |
| RF04 — Exibir previsão de cinco dias | T-04, T-12, T-13, T-23, T-24, T-27 | T-30, T-34 | Coberto |
| RF05 — Alternar unidade de temperatura | T-04, T-06, T-17, T-21, T-27 | T-29, T-32, T-35 | Coberto |
| RF06 — Atualizar valores ao trocar a unidade | T-06, T-17, T-22, T-27 | T-29, T-32, T-35 | Coberto |
| RF07 — Indicar estados da operação | T-05, T-14, T-15, T-25, T-26, T-27 | T-30, T-32, T-35 | Coberto |
| RF08 — Permitir nova consulta | T-15, T-16, T-18, T-27 | T-31, T-36 | Coberto |

**Requisitos sem tarefa correspondente:** nenhum requisito funcional da spec
ficou sem tarefa de implementação ou teste.

## Prioridade e tamanho relativo

`P0` é necessário para o primeiro fluxo utilizável; `P1` completa os requisitos
de qualidade, recuperação e cobertura; `P2` trata decisões operacionais e
preparação para produção. O tamanho é relativo ao esforço e ao risco: `P` é
pequeno, `M` médio e `G` grande.

| Tarefa | Prioridade | Tamanho | Tarefa | Prioridade | Tamanho |
| --- | --- | --- | --- | --- | --- |
| T-01 | P0 | M | T-20 | P0 | M |
| T-02 | P0 | M | T-21 | P0 | P |
| T-03 | P0 | P | T-22 | P0 | M |
| T-04 | P0 | P | T-23 | P0 | M |
| T-05 | P0 | P | T-24 | P0 | M |
| T-06 | P0 | P | T-25 | P1 | M |
| T-07 | P0 | M | T-26 | P1 | M |
| T-08 | P0 | M | T-27 | P0 | G |
| T-09 | P0 | G | T-28 | P1 | M |
| T-10 | P0 | M | T-29 | P0 | P |
| T-11 | P0 | M | T-30 | P0 | G |
| T-12 | P0 | M | T-31 | P0 | M |
| T-13 | P0 | G | T-32 | P1 | M |
| T-14 | P0 | M | T-33 | P0 | M |
| T-15 | P0 | M | T-34 | P0 | G |
| T-16 | P0 | M | T-35 | P1 | M |
| T-17 | P0 | M | T-36 | P1 | G |
| T-18 | P1 | M | T-37 | P1 | M |
| T-19 | P0 | M | T-38 | P2 | M |

## Sequência de entrega em fatias verticais

As fatias abaixo atravessam as camadas necessárias para entregar valor visível.
Dentro de cada fatia, as dependências entre tarefas continuam válidas.

### Fatia V1 — Consulta mínima visível

**Objetivo:** permitir buscar uma cidade, selecioná-la e visualizar clima atual
e previsão de cinco dias.

**Sequência:** T-01, T-02, T-03, T-04, T-05, T-06, T-07, T-08, T-09, T-10,
T-11, T-12, T-13, T-14, T-15, T-16, T-17, T-18, T-19, T-20, T-21, T-22,
T-23, T-24, T-25, T-26, T-27, T-28.

**Resultado visível:** fluxo principal funcional em desktop, com dados reais e
cinco dias renderizados; a consulta de forecast ocorre somente após seleção
explícita (RF01–RF04).

### Fatia V2 — Testes unitários e recuperação

**Objetivo:** proteger as regras, a integração de dados, o hook e os estados
contra regressões.

**Sequência:** T-29, T-30, T-31, T-32.

**Resultado visível:** conversão C/F, falhas de service, estados loading/erro/
vazio e concorrência passam a ter verificação automatizada (RF05–RF08).

### Fatia V3 — Fluxos E2E acessíveis e mobile

**Objetivo:** validar os fluxos integrados para consulta, recuperação, teclado e
telas estreitas.

**Sequência:** T-33, T-34, T-35, T-36.

**Resultado visível:** jornada principal testada em viewport `375 x 667`, sem
rolagem horizontal, com foco e nomes acessíveis, além da confirmação de troca
de unidade e recuperação de erros (RNF01, RNF02).

### Fatia V4 — Prontidão de entrega

**Objetivo:** consolidar a validação automatizada e decisões de operação.

**Sequência:** T-37, T-38.

**Resultado visível:** comandos de qualidade e E2E têm resultado registrado, e
as pendências de produção possuem decisão, responsável ou status.

## Entrega 1 — Tipos e fundação

### T-01 — Configurar Vite e TypeScript
- **Descrição:** Configurar React + Vite, TypeScript strict e scripts de desenvolvimento e build.
- **Critérios de aceite:** `pnpm dev` inicia a aplicação; `pnpm build` termina com sucesso; strict está habilitado (RNF08).
- **Dependências:** Nenhuma.
- **Arquivos prováveis:** `package.json`, `tsconfig.json`.
- **Tipo:** Infra

### T-02 — Configurar ferramentas de qualidade
- **Descrição:** Configurar Biome, Vitest, Testing Library e Playwright.
- **Critérios de aceite:** `pnpm lint` e `pnpm test` executam; Vitest reconhece testes unitários; Playwright reconhece testes E2E (RNF08).
- **Dependências:** T-01.
- **Arquivos prováveis:** `package.json`, `biome.json`, `vitest.config.ts`, `playwright.config.ts`.
- **Tipo:** Infra

### T-03 — Configurar Tailwind e estilos globais
- **Descrição:** Configurar Tailwind e o ponto de entrada dos estilos globais.
- **Critérios de aceite:** Classes Tailwind são processadas no build; `src/styles/index.css` é carregado; não há configuração duplicada (RNF01).
- **Dependências:** T-01.
- **Arquivos prováveis:** `tailwind.config.ts`, `src/styles/index.css`.
- **Tipo:** Infra

### T-04 — Definir tipos meteorológicos
- **Descrição:** Criar `Unit`, `City`, `CurrentWeather`, `ForecastDay` e `WeatherData`.
- **Critérios de aceite:** Temperaturas do domínio são Celsius; `City` preserva coordenadas, metadados e timezone; `WeatherData` exige cinco dias (RF02, RF04, RF05, RNF08).
- **Dependências:** T-01.
- **Arquivos prováveis:** `src/types/weather.ts`.
- **Tipo:** Data

### T-05 — Definir estados e erros
- **Descrição:** Criar `WeatherStatus`, `WeatherState`, `WeatherErrorKind` e `WeatherError`.
- **Critérios de aceite:** Existem estados `idle`, `loading`, `success`, `empty` e `error`; erros distinguem rede, timeout, API, resposta inválida e requisição obsoleta (RF07, RNF04).
- **Dependências:** T-04.
- **Arquivos prováveis:** `src/types/weather.ts`.
- **Tipo:** Data

## Entrega 2 — Funções puras

### T-06 — Implementar conversão de temperatura
- **Descrição:** Criar conversão e arredondamento puros entre Celsius e Fahrenheit.
- **Critérios de aceite:** Converte nos dois sentidos, trata zero, negativos e decimais e não modifica o Celsius de origem (RF05, RF06, AC06.3).
- **Dependências:** T-04.
- **Arquivos prováveis:** `src/lib/temperature.ts`.
- **Tipo:** Data

### T-07 — Implementar formatação pt-BR
- **Descrição:** Criar formatação de números, temperaturas, datas e dias da semana usando o timezone da cidade.
- **Critérios de aceite:** Datas usam o timezone recebido, inclusive na virada de dia; textos e números usam pt-BR; não há React ou rede (AC02.4, AC04.4, RNF02).
- **Dependências:** T-04.
- **Arquivos prováveis:** `src/lib/format.ts`.
- **Tipo:** Data

### T-08 — Implementar descrições WMO
- **Descrição:** Criar o mapeamento de códigos meteorológicos e fallback desconhecido.
- **Critérios de aceite:** Códigos conhecidos retornam descrições em pt-BR; código desconhecido retorna texto seguro sem lançar exceção (RF03, RF04).
- **Dependências:** Nenhuma.
- **Arquivos prováveis:** `src/lib/weatherCodes.ts`.
- **Tipo:** Data

## Entrega 3 — Services

### T-09 — Criar cliente base de requisições
- **Descrição:** Centralizar chamada HTTP, parsing JSON, timeout de 10 segundos e `AbortController`.
- **Critérios de aceite:** A chamada aceita `AbortSignal`; timeout aborta a requisição; HTTP malsucedido e JSON inválido são convertidos em erro de domínio (RNF04, RNF06).
- **Dependências:** T-02, T-05.
- **Arquivos prováveis:** `src/services/weatherService.ts`, `src/types/weather.ts`.
- **Tipo:** Data

### T-10 — Implementar busca de cidades
- **Descrição:** Implementar geocoding Open-Meteo com trim, encoding, `count=5`, `language=pt` e `format=json`.
- **Critérios de aceite:** URL HTTPS e parâmetros estão corretos; nomes com acentos são codificados; ausência de `results` retorna lista vazia (RF01, RF02, RNF06).
- **Dependências:** T-09, T-04.
- **Arquivos prováveis:** `src/services/weatherService.ts`.
- **Tipo:** Data

### T-11 — Validar e mapear cidades
- **Descrição:** Validar resultados de geocoding e convertê-los em `City`.
- **Critérios de aceite:** ID, nome, latitude e longitude são obrigatórios e válidos; país, região e timezone são preservados; item inválido é rejeitado (RF02, AC02.1, AC02.2).
- **Dependências:** T-10.
- **Arquivos prováveis:** `src/services/weatherService.ts`.
- **Tipo:** Data

### T-12 — Implementar consulta de forecast
- **Descrição:** Implementar forecast por coordenadas com campos atuais/diários, `forecast_days=5` e `timezone=auto`.
- **Critérios de aceite:** A URL contém latitude, longitude e todos os parâmetros do plano; a função é separada da busca de cidades (AC02.3, AC04.1).
- **Dependências:** T-09, T-04.
- **Arquivos prováveis:** `src/services/weatherService.ts`.
- **Tipo:** Data

### T-13 — Validar e mapear forecast
- **Descrição:** Converter o payload em `WeatherData`, associando séries diárias por índice.
- **Critérios de aceite:** Resposta válida produz clima atual e exatamente cinco dias; arrays desalinhados, campos ausentes, tipos inválidos ou menos de cinco dias são rejeitados integralmente; timezone é preservado (RF03, RF04, AC04.1, AC04.2, AC04.4).
- **Dependências:** T-12.
- **Arquivos prováveis:** `src/services/weatherService.ts`.
- **Tipo:** Data

### T-14 — Classificar falhas do serviço
- **Descrição:** Mapear rede, timeout, HTTP/rate limit e resposta inválida para `WeatherError` com retry seguro.
- **Critérios de aceite:** Cada falha recebe categoria e mensagem segura; timeout é distinguido de rede; retry é indicado sem loop automático (RF07, AC07.4, RNF04, RNF06).
- **Dependências:** T-09, T-11, T-13.
- **Arquivos prováveis:** `src/services/weatherService.ts`, `src/types/weather.ts`.
- **Tipo:** Data

## Entrega 4 — Hook

### T-15 — Implementar busca no `useWeather`
- **Descrição:** Implementar `search` e transições de geocoding no hook.
- **Critérios de aceite:** Busca válida passa por `loading` e termina em `success`, `empty` ou `error`; query/cidades são atualizadas; duplicidade é bloqueada ou substituída (AC01.1, AC01.4, AC07.2, AC07.3).
- **Dependências:** T-10, T-11, T-14, T-05.
- **Arquivos prováveis:** `src/hooks/useWeather.ts`.
- **Tipo:** Data

### T-16 — Implementar seleção e forecast no hook
- **Descrição:** Implementar `selectCity` e a consulta meteorológica após seleção explícita.
- **Critérios de aceite:** Nenhum forecast ocorre antes da seleção; `loading` não mantém dados antigos como atuais; sucesso publica `selectedCity` e `data` correspondentes (AC02.3, AC03.1, AC08.2).
- **Dependências:** T-15, T-13.
- **Arquivos prováveis:** `src/hooks/useWeather.ts`.
- **Tipo:** Data

### T-17 — Implementar retry e unidade
- **Descrição:** Implementar `retry` e `setUnit` no hook.
- **Critérios de aceite:** Retry repete a última operação elegível; `setUnit` altera somente a preferência; troca de unidade não chama service e mantém Celsius no domínio (RF05, RF06, AC06.1, AC06.2).
- **Dependências:** T-16, T-06.
- **Arquivos prováveis:** `src/hooks/useWeather.ts`.
- **Tipo:** Data

### T-18 — Proteger concorrência no hook
- **Descrição:** Adicionar request id monotônico e cancelamento de operação ativa.
- **Critérios de aceite:** Resposta antiga não sobrescreve a mais recente; operação obsoleta não mostra erro; nova operação invalida a anterior (AC08.1, AC08.2, AC08.3, RNF04).
- **Dependências:** T-16, T-14.
- **Arquivos prováveis:** `src/hooks/useWeather.ts`.
- **Tipo:** Data

## Entrega 5 — Componentes

### T-19 — Implementar `SearchBar`
- **Descrição:** Criar campo, label, validação local e callback de envio.
- **Critérios de aceite:** Vazio, espaços e mais de 100 caracteres são rejeitados sem callback; erro é associado ao campo; formulário funciona por teclado (AC01.1, AC01.2, AC01.3, AC07.5, RNF02).
- **Dependências:** T-15.
- **Arquivos prováveis:** `src/components/SearchBar.tsx`.
- **Tipo:** UI

### T-20 — Implementar resultados de cidades
- **Descrição:** Criar lista de resultados com dados para diferenciar localidades.
- **Critérios de aceite:** Cada item mostra nome, país e região quando disponíveis; tem nome acessível, foco visível e seleção por teclado (AC02.1, AC02.2, RNF02).
- **Dependências:** T-11, T-16.
- **Arquivos prováveis:** `src/components/CityResults.tsx`.
- **Tipo:** UI

### T-21 — Implementar `UnitToggle`
- **Descrição:** Criar controle acessível para Celsius e Fahrenheit.
- **Critérios de aceite:** Unidade ativa é identificável visualmente e por tecnologia assistiva; funciona por teclado e cada opção mede ao menos 44 x 44 CSS px (AC05.1, AC05.2, AC05.3, RNF01, RNF02).
- **Dependências:** T-17.
- **Arquivos prováveis:** `src/components/UnitToggle.tsx`.
- **Tipo:** UI

### T-22 — Implementar `CurrentWeather`
- **Descrição:** Criar apresentação da cidade, temperatura, condição e horário.
- **Critérios de aceite:** Renderiza props, usa as funções comuns de conversão/formatação e identifica a cidade ativa (AC03.1, AC03.2, AC06.3).
- **Dependências:** T-06, T-07, T-08, T-16.
- **Arquivos prováveis:** `src/components/CurrentWeather.tsx`.
- **Tipo:** UI

### T-23 — Implementar `ForecastCard`
- **Descrição:** Criar apresentação de um dia de previsão.
- **Critérios de aceite:** Mostra data, condição, mínima e máxima na unidade recebida; data usa timezone da cidade (AC04.3, AC04.4, AC06.3).
- **Dependências:** T-06, T-07, T-08.
- **Arquivos prováveis:** `src/components/ForecastCard.tsx`.
- **Tipo:** UI

### T-24 — Implementar `ForecastList`
- **Descrição:** Criar lista que compõe os cards de previsão.
- **Critérios de aceite:** Renderiza exatamente cinco cards com dados válidos e não apresenta previsão parcial (AC04.1, AC04.2).
- **Dependências:** T-13, T-23.
- **Arquivos prováveis:** `src/components/ForecastList.tsx`.
- **Tipo:** UI

### T-25 — Implementar estados da interface
- **Descrição:** Criar estados idle, loading, vazio e erro com ações recuperáveis.
- **Critérios de aceite:** Idle informa ausência de cidade; loading é anunciado; nenhum desses estados exibe forecast (AC07.1, AC07.2, AC07.6, RNF02).
- **Dependências:** T-17.
- **Arquivos prováveis:** `src/components/states/IdleState.tsx`, `src/components/states/LoadingState.tsx`.
- **Tipo:** UI

### T-26 — Implementar estados vazio e erro
- **Descrição:** Separar as mensagens e ações específicas de ausência de resultados e falha.
- **Critérios de aceite:** Estado vazio permite refazer busca; estado de erro mostra mensagem pt-BR e retry; dados meteorológicos não aparecem durante esses estados (AC07.3, AC07.4, AC07.6).
- **Dependências:** T-25.
- **Arquivos prováveis:** `src/components/states/EmptyState.tsx`, `src/components/states/ErrorState.tsx`.
- **Tipo:** UI

## Entrega 6 — Integração

### T-27 — Compor o fluxo no `App`
- **Descrição:** Integrar hook, busca, resultados, toggle, estados e componentes meteorológicos.
- **Critérios de aceite:** App implementa busca, seleção, retry e unidade; mantém uma cidade ativa; componentes não importam `fetch` nem montam URLs (RF01–RF08, RNF08).
- **Dependências:** T-18, T-19, T-20, T-21, T-22, T-24, T-26.
- **Arquivos prováveis:** `src/App.tsx`, `src/main.tsx`.
- **Tipo:** UI

### T-28 — Aplicar layout responsivo e acessível
- **Descrição:** Aplicar tema, contraste, foco, espaçamento e responsividade ao fluxo integrado.
- **Critérios de aceite:** Em mobile e desktop não há rolagem horizontal nem conteúdo cortado; controles têm ao menos 44 x 44 CSS px (RNF01, RNF02).
- **Dependências:** T-03, T-27.
- **Arquivos prováveis:** `src/styles/index.css`, `src/App.tsx`.
- **Tipo:** UI

## Entrega 7 — Testes

### T-29 — Testar funções puras
- **Descrição:** Testar exclusivamente a conversão de unidade de temperatura.
- **Critérios de aceite:** Testes unitários verificam Celsius para Fahrenheit, Fahrenheit para Celsius, arredondamento, zero, valores negativos e decimais; não usam rede nem React (RF05, RF06, AC06.1–AC06.3).
- **Dependências:** T-06.
- **Arquivos prováveis:** `tests/unit/lib/temperature.test.ts`.
- **Tipo:** Test

### T-30 — Testar services
- **Descrição:** Testar os services com `fetch` explicitamente mockado.
- **Critérios de aceite:** O teste substitui `fetch` por mock e verifica parâmetros/encoding, cidade válida, forecast com cinco dias, HTTP, rate limit, rede, timeout, JSON inválido, campos ausentes, tipos inválidos e arrays incompletos (RF01, RF02, RF04, AC04.2, AC07.4).
- **Dependências:** T-14.
- **Arquivos prováveis:** `tests/unit/services/weatherService.test.ts`, `tests/fixtures/openMeteo.ts`.
- **Tipo:** Test

### T-31 — Testar o hook
- **Descrição:** Testar o hook mockando somente os services.
- **Critérios de aceite:** Cobertura verifica estados, seleção explícita, retry, unidade sem request, duplicidade e resposta obsoleta ignorada (AC01.4, AC02.3, AC06.1, AC06.2, AC08.3).
- **Dependências:** T-18.
- **Arquivos prováveis:** `tests/unit/hooks/useWeather.test.ts`.
- **Tipo:** Test

### T-32 — Testar componentes e acessibilidade
- **Descrição:** Testar loading, erro e vazio com Testing Library e props controladas.
- **Critérios de aceite:** Loading possui anúncio acessível; erro exibe mensagem pt-BR e ação de retry; vazio orienta nova busca; nenhum desses estados renderiza forecast (AC07.2–AC07.6, RNF02).
- **Dependências:** T-25, T-26, T-27.
- **Arquivos prováveis:** `tests/unit/components/states.test.tsx`.
- **Tipo:** Test

### T-33 — Configurar fixtures E2E
- **Descrição:** Criar fixtures e interceptadores Playwright para geocoding e forecast.
- **Critérios de aceite:** Cenários executam sem rede externa e permitem respostas válidas, vazias, inválidas e lentas por cenário (RNF04, RNF08).
- **Dependências:** T-27.
- **Arquivos prováveis:** `tests/e2e/fixtures.ts`, `tests/e2e/helpers.ts`.
- **Tipo:** Test

### T-34 — Testar jornada principal E2E
- **Descrição:** Testar no navegador o fluxo principal em desktop e viewport mobile de 375 x 667.
- **Critérios de aceite:** Em ambas as viewports, a busca exibe resultados diferenciados; forecast só é solicitado após seleção; clima atual e exatamente cinco dias são exibidos; não há rolagem horizontal nem conteúdo cortado (AC02.1–AC02.3, AC03.1, AC04.1, RNF01).
- **Dependências:** T-28, T-33.
- **Arquivos prováveis:** `tests/e2e/search-and-forecast.spec.ts`.
- **Tipo:** Test

### T-35 — Testar unidade e recuperação E2E
- **Descrição:** Testar C/F, validação local, vazio, erro e retry no navegador.
- **Critérios de aceite:** Todas as temperaturas mudam sem nova requisição; entradas inválidas não chamam API; vazio e erro permitem recuperação (AC01.2, AC01.3, AC05.1–AC05.3, AC06.1–AC06.3, AC07.3, AC07.4).
- **Dependências:** T-28, T-33.
- **Arquivos prováveis:** `tests/e2e/unit-and-recovery.spec.ts`.
- **Tipo:** Test

### T-36 — Testar nova consulta e teclado E2E
- **Descrição:** Testar nova cidade, concorrência e operação integral por teclado.
- **Critérios de aceite:** Nova consulta não recarrega; resposta antiga não substitui a recente; busca, seleção e toggle funcionam sem mouse; foco e nomes acessíveis permanecem corretos (AC08.1–AC08.3, RNF02).
- **Dependências:** T-28, T-33.
- **Arquivos prováveis:** `tests/e2e/concurrency-accessibility.spec.ts`.
- **Tipo:** Test

## Entrega 8 — Hardening

### T-37 — Executar validação de entrega
- **Descrição:** Consolidar lint, build, testes unitários e Playwright disponível.
- **Critérios de aceite:** `pnpm lint`, `pnpm build` e `pnpm test` passam; E2E passa quando o navegador está disponível; falhas de ambiente são distinguidas de falhas do produto (RNF08).
- **Dependências:** T-29, T-30, T-31, T-32, T-34, T-35, T-36.
- **Arquivos prováveis:** `package.json`, `README.md`.
- **Tipo:** Infra

### T-38 — Registrar decisões operacionais
- **Descrição:** Documentar navegadores, desempenho, retry/backoff, quota/SLA/atribuição, WCAG, observabilidade, CSP e política de dados.
- **Critérios de aceite:** Cada pendência do plano possui decisão, responsável ou status; logs excluem dados sensíveis; nenhuma meta de produção é inventada (RNF01, RNF02, RNF04, RNF06, RNF07, RNF08).
- **Dependências:** T-37.
- **Arquivos prováveis:** `README.md`, `docs/operations.md`.
- **Tipo:** Infra