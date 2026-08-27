# Plano Técnico — Weather App

Este plano deriva de `specs/weather-app-spec.md`, que é a fonte da verdade para
escopo e comportamento. As referências `RF`, `RNF` e `AC` apontam para os
requisitos dessa especificação.

## Architecture

Aplicação client-side React + Vite, organizada em camadas pequenas:

```text
SearchBar / resultados / UnitToggle
                |
             App + useWeather
          /                 \
  weatherService        format + temperature + weatherCodes
          |
    Open-Meteo APIs
```

- **Apresentação:** componentes sem acesso direto à rede; renderizam sucesso,
  loading, vazio e erro com semântica acessível (RF03, RF04, RF07, RNF02).
- **Orquestração:** `useWeather` mantém a máquina de estados e coordena busca,
  seleção, retry e descarte/cancelamento de respostas obsoletas (RF01, RF02,
  RF08, RNF04).
- **Dados:** `weatherService` encapsula URLs, timeout, HTTP, parsing e
  mapeamento da API para tipos de domínio (RNF08).
- **Funções puras:** conversão de temperatura, formatação pt-BR e tradução de
  códigos meteorológicos ficam isoladas e testáveis.

Uma cidade ativa é mantida por vez. A seleção é sempre explícita: a busca de
cidades não consulta nem apresenta previsão automaticamente (RF02/AC02.3).

As dependências seguem uma direção única: `App` compõe componentes e hook;
`hooks` chamam `services` e `lib`; `services` usam tipos compartilhados e APIs
externas; `lib` não conhece React, estado ou rede. Componentes recebem dados e
callbacks por props e não devem importar `fetch` nem montar URLs. Essa fronteira
concentra efeitos colaterais no serviço e as transições de estado no hook,
reduzindo acoplamento e tornando cada camada substituível.

Responsabilidades por camada:

- **`components`:** captura interação, acessibilidade e renderização. `SearchBar`
  valida e envia a entrada, `UnitToggle` altera a unidade, componentes de clima
  apresentam dados já normalizados e `states/` comunica loading, vazio e erro.
- **`hooks`:** mantém estado da tela, coordena as operações assíncronas, aplica
  retry e protege contra respostas fora de ordem. Não contém markup nem regras
  de parsing da Open-Meteo.
- **`services`:** constrói requests, aplica timeout, trata HTTP/JSON, valida o
  contrato externo e converte o payload para os tipos de domínio. Não conhece
  componentes nem decide como mensagens serão exibidas.
- **`lib`:** concentra funções determinísticas, como conversão C/F, formatação
  de datas com timezone e descrição de códigos WMO. Não mantém estado.

## Tech Stack

- **TypeScript strict:** contratos explícitos e validação de respostas externas.
- **React:** componentes funcionais e estado local, adequado ao fluxo de uma
  cidade sem necessidade de store global.
- **Vite:** desenvolvimento e build simples para uma SPA client-side.
- **Tailwind CSS:** layout responsivo e estados visuais consistentes com o tema
  definido pelo projeto.
- **Open-Meteo:** geocoding e forecast sem API key, conforme o escopo.
- **Vitest + Testing Library:** funções puras, serviços, hook e componentes.
- **Playwright:** fluxos críticos no navegador, incluindo teclado e viewport
  móvel.
- **Biome:** lint e formatação conforme a configuração do repositório.

Não serão introduzidos Redux, cache persistente, camada de backend ou biblioteca
de busca: não há necessidade no escopo atual e essas escolhas aumentariam o
custo sem resolver requisito (RF08, RNF08).

## Project Structure

```text
src/
  App.tsx                         composição e estados de tela
  components/                     apresentação e controles
    SearchBar.tsx                 entrada, validação e envio
    CurrentWeather.tsx            clima atual
    ForecastList.tsx              cinco dias
    ForecastCard.tsx              um dia
    UnitToggle.tsx                Celsius/Fahrenheit acessível
    states/                        loading, vazio e erro
  hooks/useWeather.ts             orquestração e concorrência
  services/weatherService.ts      Open-Meteo, timeout e normalização
  lib/temperature.ts              conversão e arredondamento, sem efeitos
  lib/format.ts                   datas, números e textos pt-BR, sem efeitos
  lib/weatherCodes.ts             códigos WMO para descrição, sem efeitos
  types/weather.ts                contratos de domínio
  styles/index.css                estilos globais e responsividade
tests/
  unit/                            regras, serviço e componentes
  e2e/                             jornadas de usuário
```

Cada componente tem responsabilidade única; acesso à API e regras de conversão
não devem ser duplicados na UI (RNF08).

Essa estrutura permite testar cada fronteira com baixo custo:

- `lib` recebe entradas e compara saídas, sem mocks;
- `services` usa `fetch` mockado para verificar URL, parâmetros, mapeamento,
  timeout e rejeição de respostas inválidas;
- `hooks` usa serviços mockados para verificar a máquina de estados, retry,
  seleção explícita e descarte de respostas obsoletas;
- `components` testa comportamento acessível com Testing Library, fornecendo
  props e callbacks controlados;
- E2E valida somente os fluxos integrados críticos com as APIs interceptadas,
  evitando que detalhes internos tornem os testes frágeis.

## Data Model

As temperaturas meteorológicas são armazenadas em Celsius. A unidade escolhida
é somente uma preferência de apresentação e começa em Celsius (RF05, RF06).

```ts
type Unit = 'celsius' | 'fahrenheit';

interface City {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

interface CurrentWeather {
  time: string;
  temperature: number;
  weatherCode: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  precipitation: number;
}

interface ForecastDay {
  date: string;
  min: number;
  max: number;
  weatherCode: number;
  precipitationProbability: number;
}

interface WeatherData {
  city: City;
  current: CurrentWeather;
  forecast: ForecastDay[]; // exatamente 5 itens válidos
}
```

O fuso pertence a `City`; o valor `timezone` retornado pelo forecast deve
complementar ou validar esse campo e ser usado pelo formatador, sem duplicá-lo
em `WeatherData`. O contrato pode omitir campos opcionais da fonte na
apresentação, mas `current`, seus campos obrigatórios e cada item de `forecast`
devem ser validados. Respostas com menos de cinco dias, arrays desalinhados, números
ausentes ou estrutura inválida resultam em erro, nunca em previsão parcial
(RF04/AC04.2). O fuso retornado pela fonte acompanha os dados para formatar
datas em pt-BR (AC02.4, AC04.4).

## Data Flow

```mermaid
flowchart LR
  A[Input de busca] --> B{Entrada valida?}
  B -- Nao --> E1[Erro de validacao junto ao campo]
  E1 --> U[Componentes de UI]
  B -- Sim --> C[Service de geocoding]
  C --> D{Resultados encontrados?}
  C -- Rede, HTTP ou JSON invalido --> E2[Erro de geocoding]
  E2 --> H[Hook de estado]
  D -- Nao --> E3[Estado vazio]
  E3 --> H
  D -- Sim --> S[Selecao explicita de cidade]
  S --> F[Service de forecast]
  F --> G{Resposta valida com 5 dias?}
  F -- Rede, timeout ou HTTP --> E4[Erro de forecast]
  G -- Nao --> E5[Erro de resposta parcial]
  E4 --> H
  E5 --> H
  G -- Sim --> H[Hook de estado]
  H --> U[Componentes de UI]
  U --> T[Conversao C/F na renderizacao]
```

1. O usuário envia o formulário; `SearchBar` aplica `trim`, valida texto não
   vazio e limite de 100 caracteres. Falha local não chama a API (RF01).
2. `useWeather.search` marca `loading`, limpa erro e chama
   `weatherService.searchCities`.
3. O serviço consulta o endpoint de geocoding e mapeia resultados para `City`.
   Lista vazia produz estado `empty`; resultados ficam selecionáveis e mostram
   nome, país e região quando disponíveis (RF02, AC07.3).
4. Ao selecionar um `City`, o hook invalida a operação anterior, marca
   `loading` e chama `getWeather(city)` com latitude e longitude.
5. O serviço valida HTTP, timeout, JSON e todos os campos obrigatórios, mapeia
   a resposta para `WeatherData` e conserva Celsius.
6. Em sucesso, o hook publica cidade e clima juntos; a UI renderiza o clima
  atual, o horário de referência quando disponível e exatamente cinco cards.
  Em erro, mantém a tela recuperável e não associa dados à nova cidade
  (RF07, RF08, RNF05).
7. `UnitToggle` altera apenas `Unit`; todas as temperaturas visíveis passam pela
   mesma função de conversão e formatação, sem novo request (RF05/RF06).

Cada operação recebe um request id monotonicamente crescente; toda resposta
verifica esse id antes de atualizar o estado. `AbortController` também cancela
requisições ativas quando suportado, mas é otimização: o request id é a garantia
contra respostas fora de ordem (AC08.3).

## External APIs

### Geocoding

`GET https://geocoding-api.open-meteo.com/v1/search`

Parâmetros relevantes:

- `name=<trimmed>`: texto da cidade, com espaços externos removidos e URL
  encoded;
- `count=5`: limita a lista de resultados exibida;
- `language=pt`: solicita nomes e metadados em português quando disponíveis;
- `format=json`: define o formato da resposta.

Exemplo resumido:

```json
{
  "results": [
    {
      "id": 3448439,
      "name": "São Paulo",
      "latitude": -23.55,
      "longitude": -46.63,
      "timezone": "America/Sao_Paulo",
      "country": "Brasil",
      "admin1": "São Paulo"
    }
  ],
  "generationtime_ms": 0.2
}
```

Mapeamento para `City`: `id`, `name`, `country`, `admin1`, `latitude`,
`longitude` e `timezone` são copiados para os campos de mesmo nome. Se não
houver `results`, o adaptador retorna `City[]` vazio. Cada resultado deve ser
validado antes de ser exposto à UI; `country`, `admin1` e `timezone` podem ser
ausentes conforme a fonte.

### Forecast

`GET https://api.open-meteo.com/v1/forecast`

Parâmetros relevantes:

- `latitude=<city.latitude>` e `longitude=<city.longitude>`: coordenadas da
  cidade selecionada;
- `current=temperature_2m,relative_humidity_2m,wind_speed_10m,surface_pressure,precipitation,weather_code`:
  campos do clima atual;
- `daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max`:
  séries diárias usadas na previsão;
- `forecast_days=5`: solicita hoje e os quatro dias seguintes;
- `timezone=auto`: retorna datas e horários no fuso das coordenadas.

Exemplo resumido:

```json
{
  "timezone": "America/Sao_Paulo",
  "current": {
    "time": "2026-08-26T10:00",
    "temperature_2m": 19.4,
    "relative_humidity_2m": 72,
    "wind_speed_10m": 8.1,
    "surface_pressure": 1012.3,
    "precipitation": 0.0,
    "weather_code": 2
  },
  "daily": {
    "time": ["2026-08-26", "2026-08-27"],
    "weather_code": [2, 61],
    "temperature_2m_max": [24.1, 22.0],
    "temperature_2m_min": [16.2, 15.8],
    "precipitation_probability_max": [20, 70]
  }
}
```

O exemplo mostra duas entradas apenas para ser resumido; a resposta válida para
o produto deve conter exatamente cinco posições em todas as séries diárias.

Mapeamento para o modelo:

| Resposta Open-Meteo | Modelo interno |
| --- | --- |
| `current.time` | `CurrentWeather.time` |
| `current.temperature_2m` | `CurrentWeather.temperature` |
| `current.relative_humidity_2m` | `CurrentWeather.humidity` |
| `current.wind_speed_10m` | `CurrentWeather.windSpeed` |
| `current.surface_pressure` | `CurrentWeather.pressure` |
| `current.precipitation` | `CurrentWeather.precipitation` |
| `current.weather_code` | `CurrentWeather.weatherCode` |
| `daily.time[i]` | `ForecastDay.date` |
| `daily.temperature_2m_min[i]` | `ForecastDay.min` |
| `daily.temperature_2m_max[i]` | `ForecastDay.max` |
| `daily.weather_code[i]` | `ForecastDay.weatherCode` |
| `daily.precipitation_probability_max[i]` | `ForecastDay.precipitationProbability` |
| `timezone` | `City.timezone` ou contexto de formatação |

O adaptador associa os campos de mesmo índice `i` para construir cada
`ForecastDay`, verifica que todas as séries têm cinco posições e rejeita
qualquer campo obrigatório ausente ou não numérico. As temperaturas retornam em
Celsius e o `city` selecionado é anexado para formar `WeatherData`.

O adaptador traduz o formato da Open-Meteo para o modelo interno e não expõe
detalhes da API aos componentes. Todas as chamadas usam HTTPS em produção
(RNF06). Limites, atribuição, quota e SLA do provedor devem ser confirmados
antes do lançamento.

## State Management

Estado local no hook `useWeather`, sem persistência entre sessões:

```ts
type WeatherStatus = 'idle' | 'loading' | 'success' | 'error' | 'empty';

interface WeatherState {
  status: WeatherStatus;
  query: string;
  cities: City[];
  selectedCity: City | null;
  data: WeatherData | null;
  error: string | null;
  unit: Unit;
}
```

O estado vive no hook porque busca, seleção e forecast formam um único fluxo de
uma cidade por vez. `App` apenas distribui o estado e as ações aos componentes;
não há estado meteorológico duplicado em cada card ou componente.

Estados e transições explícitos:

- **`idle`:** estado inicial, sem cidade selecionada ou dados meteorológicos;
  permite iniciar uma busca.
- **`loading`:** geocoding ou forecast em andamento; desabilita o submit que
  duplicaria a operação e comunica progresso visual e semanticamente.
- **`success`:** possui `selectedCity` e `data` correspondentes; renderiza clima
  atual e exatamente cinco dias.
- **`empty`:** busca válida concluída sem cidades; mantém a possibilidade de
  corrigir ou refazer a busca, mas não renderiza clima.
- **`error`:** falha de validação externa ou forecast; possui mensagem e ação de
  recuperação. Não publica resposta parcial nem dados da cidade nova como se
  fossem válidos.

Transições principais: `idle -> loading -> empty|error|success` para busca;
`success -> loading -> error|success` para uma nova seleção; qualquer nova
operação invalida o resultado anterior. `success` exige dados completos, e
`idle`, `empty` e `error` não podem renderizar previsão sem um `WeatherData`
válido associado à cidade ativa.

O hook expõe as ações `search(query)`, `selectCity(city)`, `retry()` e
`setUnit(unit)`. Busca duplicada durante loading é bloqueada ou substituída por
uma operação identificada mais recente, sem permitir atualizações fora de ordem
(AC01.4, AC08.3).

### Unidade derivada na apresentação

`WeatherData` permanece imutável em Celsius e `unit` é o único valor alterado
por `setUnit`. Na renderização, cada temperatura passa pela mesma função pura:

```ts
function convertTemperature(valueCelsius: number, unit: Unit): number {
  return unit === 'fahrenheit' ? (valueCelsius * 9) / 5 + 32 : valueCelsius;
}
```

`CurrentWeather.temperature`, `ForecastDay.min` e `ForecastDay.max` são
convertidos sob demanda e formatados com o símbolo correspondente (`°C` ou
`°F`). O estado original nunca é sobrescrito, não há conversão acumulada e a
troca de unidade não chama `searchCities` nem `getWeather` (RF05, RF06,
AC06.1–AC06.3). A mesma regra deve ser usada em todos os componentes que
exibem temperatura.

## Error Handling

O serviço transforma falhas técnicas em um erro de domínio com categoria,
mensagem segura para a UI e indicação de retry:

```ts
type WeatherErrorKind =
  | 'network'
  | 'timeout'
  | 'api'
  | 'invalid-response'
  | 'stale-request';

interface WeatherError {
  kind: WeatherErrorKind;
  message: string;
  retryable: boolean;
}
```

- **Validação local:** mensagem junto ao campo para vazio, espaços ou mais de
  100 caracteres; nenhuma chamada externa.
- **Loading:** indicador visual e anúncio acessível durante cada operação.
- **Sem resultados:** estado vazio com orientação para corrigir ou refazer a
  busca.
- **Rede:** classifica falha de conexão como `network`, mostra mensagem em pt-BR
  e oferece nova tentativa.
- **Timeout:** usa `timeout`, com limite inicial de 10 segundos, cancela a
  requisição e oferece retry limitado. O número máximo de tentativas e o
  backoff devem ser definidos antes do lançamento.
- **API:** respostas HTTP malsucedidas, rate limit e indisponibilidade usam
  `api`; o status técnico pode ser registrado, mas a UI recebe mensagem
  acionável e sem detalhes sensíveis.
- **Resposta parcial ou inválida:** JSON inválido, campos ausentes, tipos
  incorretos, arrays desalinhados ou menos de cinco dias usam
  `invalid-response`; a resposta inteira é descartada e nenhuma previsão
  parcial é exibida.
- **Concorrência:** o request id impede que operação antiga sobrescreva a mais
  recente; `AbortController` cancela a requisição ativa quando suportado. Uma
  resposta descartada usa `stale-request` internamente e não altera a tela nem
  apresenta erro ao usuário.
- **Dados anteriores:** não serão exibidos como atuais durante nova seleção ou
  falha; cache e política de dados antigos permanecem fora da primeira versão
  (RNF05).

Erros inesperados são normalizados em `api` ou `invalid-response`, conforme o
ponto de falha. O retry é limitado e não deve formar loop automático. Logs
operacionais podem registrar categoria, latência e status sem entrada pessoal
ou dados sensíveis (RNF06, RNF08). O esquema de eventos, retenção,
consentimento e destino ainda precisam ser definidos.

## Testing Strategy

### Vitest + Testing Library

Usar testes rápidos e determinísticos para regras e fronteiras internas:

- **`lib`:** testar conversão Celsius/Fahrenheit, arredondamento, zero,
  negativos e decimais; formatação de datas no timezone da cidade; códigos WMO
  conhecidos e fallback para código desconhecido. Essas funções devem ser
  testadas sem mocks.
- **`services`:** mockar `fetch` para verificar URL, parâmetros, encoding e
  mapeamento de `City`/`WeatherData`; cobrir HTTP malsucedido, rate limit,
  timeout, falha de rede, JSON inválido, campos ausentes, arrays desalinhados,
  valores não numéricos e previsão com menos de cinco dias. Também verificar que
  uma resposta válida produz exatamente cinco `ForecastDay`.
- **`hooks`:** mockar as funções do serviço e verificar transições
  `idle/loading/success/error/empty`, seleção explícita, retry, bloqueio de
  submissão duplicada e descarte de resposta obsoleta.
- **`components`:** testar com Testing Library e props controladas a associação
  de labels, operação por teclado, foco visível, estado acessível do toggle,
  além das telas de loading, erro, vazio e sucesso. No sucesso, verificar clima
  atual e exatamente cinco dias; na troca de unidade, verificar atualização sem
  nova chamada ao serviço.

Vitest deve validar comportamento e contratos, não detalhes de classes CSS ou
estrutura interna dos componentes. Mocks de `fetch` ficam restritos aos testes
de serviço; testes de hook e componentes mockam a fronteira imediatamente
abaixo para manter a causa de uma falha localizável.

### Playwright

Executar fluxos integrados no navegador com as APIs interceptadas para manter
os cenários reproduzíveis e não depender de quota externa:

- buscar uma cidade válida, exibir resultados homônimos, selecionar uma opção e
  renderizar clima atual e cinco dias;
- alternar Celsius/Fahrenheit e confirmar que todas as temperaturas mudam sem
  nova requisição de rede;
- rejeitar entrada vazia ou acima de 100 caracteres sem chamada externa;
- exibir e recuperar estados vazio e erro;
- iniciar uma nova consulta sem reload e garantir que resposta antiga não
  substitui a cidade mais recente;
- operar busca, seleção e toggle apenas pelo teclado;
- executar os fluxos principais em viewport móvel, por exemplo 375 x 667, e
  verificar ausência de rolagem horizontal, conteúdo cortado ou controles
  menores que 44 x 44 CSS px, conforme RNF01.

Os testes E2E também devem verificar nomes acessíveis, estados anunciados de
loading/erro e foco após ações relevantes. Um smoke test opcional contra a API
real pode detectar mudanças do provedor, mas não substitui os cenários
interceptados nem deve bloquear a suíte principal.

Antes de concluir, executar `pnpm lint`, `pnpm build` e `pnpm test`; executar a
suíte Playwright quando o ambiente de navegador estiver disponível.

## Risks & Trade-offs

| Risco/decisão | Escolha | Consequência e mitigação |
| --- | --- | --- |
| Open-Meteo lento, indisponível ou limitado | timeout, erro acionável e retry limitado | Pode haver nova espera; não esconder falha nem criar loop. |
| Homônimos | seleção explícita e país/região no resultado | Um passo extra reduz seleção incorreta. |
| Respostas incompletas | validação antes de publicar `WeatherData` | Menos conteúdo disponível, porém evita previsão enganosa. |
| Concorrência de buscas | abortar/ignorar operações obsoletas | Requer request id no hook, sem store global. |
| Celsius/Fahrenheit | armazenar Celsius e converter na apresentação | Simples e instantâneo, sem nova chamada. |
| Datas locais | `timezone=auto` e formatação com fuso da cidade | Exige testes de virada de dia e não usar fuso do dispositivo. |
| Cache/offline | fora da primeira versão | Menor complexidade, mas falhas dependem de rede e são comunicadas. |
| Escopo crescente | sem contas, favoritos, GPS ou múltiplas cidades | Mantém o modelo simples; extensões ficam para backlog. |
| Requisitos ainda abertos | registrar metas de desempenho, suporte, WCAG, quota e observabilidade como decisões pré-lançamento | O plano evita inventar compromissos não aprovados. |

Alternativas consideradas:

- **Store global (Redux/Zustand) versus estado local no hook:** uma store
  facilitaria compartilhamento futuro, mas adiciona boilerplate e uma fronteira
  global desnecessária para uma cidade ativa. O hook local mantém o fluxo
  explícito e é suficiente para RF08.
- **MSW versus mock nativo de `fetch`:** MSW aproxima o teste do comportamento
  de rede e pode ser adotado se os mocks crescerem; o mock nativo é menor para o
  conjunto atual e mantém os testes do serviço focados nos contratos.
- **Testar contra Open-Meteo real versus interceptar requests:** a API real
  oferece um smoke test de compatibilidade, porém é lenta e sujeita a quota,
  dados variáveis e indisponibilidade. Playwright interceptado é a estratégia
  determinística principal.
- **Retry automático versus ação manual:** retry automático pode melhorar
  falhas transitórias, mas aumenta requests e pode agravar rate limiting. A
  primeira versão usa retry limitado acionado pelo usuário; backoff automático
  fica condicionado aos requisitos operacionais em aberto.
- **Converter e armazenar ambas as unidades versus derivar na renderização:**
  armazenar cópias pode causar divergência e conversões acumuladas. Manter
  Celsius como fonte única e derivar C/F é mais simples e garante troca sem
  request.

## Spec Coverage & Pending Decisions

Os requisitos funcionais RF01–RF08 estão contemplados: validação e busca,
seleção explícita, clima atual, cinco dias completos, unidade C/F, estados
operacionais, recuperação e nova consulta sem reload. Os requisitos não
funcionais RNF01–RNF08 também têm decisões de arquitetura, acessibilidade,
resiliência, segurança, compatibilidade, manutenibilidade e testes associadas.

Antes da implementação final ou do lançamento, a spec ainda exige decisões de
produto/operação para:

- metas quantitativas de desempenho e navegadores/dispositivos suportados;
- regra de busca (mínimo de caracteres, campos aceitos e eventual debounce);
- campos meteorológicos adicionais além do conjunto atual;
- política de atualização, cache e apresentação de dados antigos;
- máximo de retries e backoff, além do timeout definitivo;
- quota, SLA, licença e atribuição da Open-Meteo;
- tratamento de códigos meteorológicos desconhecidos e campos contraditórios;
- nível de conformidade de acessibilidade, idealmente WCAG 2.2 AA;
- eventos, métricas, retenção, consentimento e anonimização de observabilidade;
- CSP, proteção contra abuso e limites de segurança específicos.

Essas pendências não impedem o escopo funcional inicial, mas devem ser
resolvidas antes de transformar o plano em critérios de produção. Não foram
adicionados cache, store global, backend, autenticação ou novas integrações,
pois seriam over-engineering para o escopo aprovado.