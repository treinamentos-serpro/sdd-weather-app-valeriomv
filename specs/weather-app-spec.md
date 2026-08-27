# Especificação do Produto — Aplicação de Previsão do Tempo

## Overview

### Visão do produto

Aplicação web responsiva que permite consultar rapidamente o clima de uma
cidade e visualizar a previsão de cinco dias. A primeira versão será voltada a
pessoas que precisam tomar decisões práticas sobre deslocamento, viagens e
rotina, especialmente em dispositivos móveis.

### Objetivos

- Permitir que o usuário encontre uma cidade e confirme que selecionou a
  localidade correta.
- Apresentar o clima atual de forma clara e acionável.
- Oferecer uma visão resumida de hoje e dos quatro dias seguintes.
- Permitir a leitura das temperaturas em Celsius ou Fahrenheit.
- Comunicar claramente carregamento, resultados vazios e falhas.
- Entregar uma experiência acessível, responsiva e sem necessidade de conta.

### Escopo da primeira versão

- Uma cidade consultada por vez.
- Interface integralmente em português do Brasil.
- Dados de geocodificação e previsão fornecidos pelo Open-Meteo, sem API key.
- Temperatura em Celsius como unidade inicial.
- Previsão diária de hoje mais quatro dias seguintes.

## Functional Requirements

### RF01 — Buscar cidades

O sistema deve permitir que o usuário informe o nome de uma cidade e inicie
uma busca. A busca deve ser explícita, por envio do formulário ou ação
equivalente, e não deve depender de uma conta.

Antes da consulta, o sistema deve remover espaços nas extremidades e aceitar
somente texto não vazio com até 100 caracteres. Texto vazio, composto apenas
por espaços ou acima do limite deve ser rejeitado localmente, sem requisição.

### RF02 — Selecionar uma cidade

O sistema deve exibir os resultados compatíveis com a busca para que o usuário
selecione a localidade desejada. Cada resultado deve apresentar informação
suficiente para diferenciar cidades homônimas, incluindo, quando disponível,
país e região/estado.

Cada resultado deve manter seu identificador, latitude, longitude e fuso horário
quando fornecidos pela fonte. A previsão só deve ser solicitada após seleção
explícita de um resultado.

### RF03 — Exibir clima atual

Após a seleção de uma cidade, o sistema deve exibir pelo menos o nome da
localidade selecionada, a temperatura atual e uma descrição compreensível da
condição meteorológica. A tela deve deixar claro que os dados são referentes à
cidade escolhida.

### RF04 — Exibir previsão de cinco dias

Após a seleção de uma cidade, o sistema deve exibir uma visão diária de cinco
dias: o dia atual e os quatro dias seguintes. Cada dia deve conter, no mínimo,
data ou dia da semana, condição meteorológica e temperaturas mínima e máxima,
quando fornecidas pela fonte.

Se a fonte retornar menos de cinco dias ou não fornecer um campo obrigatório de
um dia, a resposta deve ser tratada como inválida e a aplicação não deve
apresentar uma previsão parcial como completa.

### RF05 — Alternar unidade de temperatura

O sistema deve permitir alternar a exibição das temperaturas entre graus
Celsius (°C) e graus Fahrenheit (°F). A unidade ativa deve ser identificável
visualmente e por tecnologia assistiva.

### RF06 — Atualizar valores ao trocar a unidade

Ao trocar a unidade, o sistema deve converter e atualizar todas as temperaturas
visíveis de forma consistente, incluindo clima atual e previsão, sem exigir uma
nova busca ou seleção de cidade.

### RF07 — Indicar estados da operação

O sistema deve comunicar de forma compreensível os estados principais do fluxo:

- carregamento durante a busca de cidade ou consulta meteorológica;
- ausência de cidade selecionada antes da primeira consulta;
- nenhum resultado para uma busca válida;
- entrada inválida ou vazia;
- falha de rede, timeout, indisponibilidade da fonte ou resposta inválida.

As mensagens de erro devem orientar o usuário sobre uma ação de recuperação,
como tentar novamente ou realizar nova busca.

Erros de validação devem ser apresentados junto ao campo; erros de busca,
timeout, HTTP, limite do provedor e respostas inválidas devem ser apresentados
em um estado recuperável. Nenhum dado meteorológico deve ser mostrado sem uma
cidade correspondente.

### RF08 — Permitir nova consulta

Depois de uma consulta, o usuário deve poder pesquisar e selecionar outra cidade
sem recarregar a página. Os dados exibidos devem ser substituídos pelos dados da
nova cidade somente quando a nova seleção for concluída.

## User Stories

### US01 — Buscar cidades

Como pessoa que precisa consultar o clima, quero buscar uma cidade pelo nome
para encontrar a localidade de interesse.

### US02 — Selecionar uma cidade

Como pessoa que consulta uma cidade, quero diferenciar e selecionar um
resultado para garantir que a previsão corresponde à localidade correta.

### US03 — Consultar o clima atual

Como pessoa em deslocamento ou organizando a rotina, quero visualizar o clima
atual da cidade selecionada para tomar decisões práticas.

### US04 — Consultar a previsão de cinco dias

Como pessoa planejando os próximos dias, quero visualizar a previsão diária de
cinco dias para organizar minha rotina ou viagem.

### US05 — Alternar unidade de temperatura

Como pessoa com preferência de unidade, quero alternar entre Celsius e
Fahrenheit para interpretar as temperaturas com facilidade.

### US06 — Atualizar temperaturas sem nova busca

Como pessoa que alterna a unidade de temperatura, quero que todos os valores
visíveis sejam atualizados imediatamente para comparar os dados sem repetir a
consulta.

### US07 — Entender os estados da operação

Como pessoa usando a aplicação, quero receber feedback claro sobre carregamento,
ausência de resultados, validação e falhas para saber o que está acontecendo e
como prosseguir.

### US08 — Fazer uma nova consulta

Como pessoa que precisa consultar outra localidade, quero pesquisar uma nova
cidade sem recarregar a página para continuar usando a aplicação com agilidade.

## Acceptance Criteria

### RF01 — Buscar cidades

- **AC01.1 — Given** que o usuário está na aplicação e o campo de cidade contém um nome
  válido, **When** ele envia o formulário de busca, **Then** o sistema inicia a
  consulta de cidades e indica que a operação está em andamento.
- **AC01.2 — Given** que o campo de cidade está vazio ou contém apenas espaços, **When** o
  usuário tenta enviar a busca, **Then** o sistema não realiza a consulta e
  informa que uma cidade deve ser informada.
  - **AC01.3 — Given** que o campo contém mais de 100 caracteres após o trim, **When** o
    usuário tenta enviar a busca, **Then** o sistema rejeita a entrada sem fazer
    uma requisição e informa o limite aplicável.
- **AC01.4 — Given** que uma busca de cidades está em andamento, **When** o usuário tenta
  enviá-la novamente, **Then** o sistema evita a duplicação da operação e mantém
  o estado de carregamento compreensível.

### RF02 — Selecionar uma cidade

- **AC02.1 — Given** que a busca retorna uma ou mais cidades, **When** os resultados são
  apresentados, **Then** cada resultado pode ser selecionado e exibe o nome da
  cidade e os dados de desambiguação disponíveis.
- **AC02.2 — Given** que a busca retorna cidades homônimas, **When** o usuário visualiza
  os resultados, **Then** cada resultado exibe diferenças relevantes, como país e
  região ou estado, antes da seleção.
- **AC02.3 — Given** que os resultados da busca estão visíveis, **When** o usuário
  seleciona um resultado, **Then** o sistema define essa localidade como ativa e
  inicia a consulta meteorológica usando as coordenadas selecionadas.
  - **AC02.4 — Given** que um resultado possui fuso horário, **When** a previsão é
    consultada, **Then** esse fuso é usado para determinar e formatar as datas.

### RF03 — Exibir clima atual

- **AC03.1 — Given** que o usuário selecionou uma cidade e a consulta meteorológica foi
  concluída com sucesso, **When** os dados são exibidos, **Then** a tela mostra o
  nome da cidade selecionada, a temperatura atual e uma descrição compreensível
  da condição meteorológica.
- **AC03.2 — Given** que o clima atual está sendo exibido, **When** o usuário identifica a
  unidade ativa, **Then** a temperatura apresentada corresponde a essa unidade
  e os dados ficam associados à cidade selecionada.

### RF04 — Exibir previsão de cinco dias

- **AC04.1 — Given** que os dados meteorológicos da cidade foram carregados com sucesso,
  **When** o usuário visualiza a previsão, **Then** a aplicação exibe exatamente
  cinco entradas diárias, correspondentes ao dia atual e aos quatro dias
  seguintes.
  - **AC04.2 — Given** que a resposta possui menos de cinco dias ou omite um campo
    obrigatório, **When** a aplicação a processa, **Then** exibe erro de dados e
    não renderiza uma previsão parcial.
- **AC04.3 — Given** que uma entrada diária possui dados completos, **When** ela é
  exibida, **Then** apresenta data ou dia da semana, condição meteorológica e
  temperaturas mínima e máxima.
- **AC04.4 — Given** que a fonte fornece o fuso horário da cidade, **When** as entradas
  diárias são exibidas, **Then** as datas e os dias da semana são formatados em
  pt-BR usando o fuso horário fornecido.

### RF05 — Alternar unidade de temperatura

- **AC05.1 — Given** que a unidade ativa é Celsius, **When** o usuário seleciona
  Fahrenheit, **Then** o controle identifica Fahrenheit como ativo e a interface
  passa a exibir a unidade °F.
- **AC05.2 — Given** que a unidade ativa é Fahrenheit, **When** o usuário seleciona
  Celsius, **Then** o controle identifica Celsius como ativo e a interface passa
  a exibir a unidade °C.
- **AC05.3 — Given** que o controle de unidade está disponível, **When** uma tecnologia
  assistiva consulta seu estado, **Then** a unidade ativa é identificável sem
  depender apenas de cor ou posição visual.

### RF06 — Atualizar valores ao trocar a unidade

- **AC06.1 — Given** que o clima atual e a previsão estão exibidos em Celsius, **When** o
  usuário troca a unidade para Fahrenheit, **Then** todas as temperaturas
  visíveis são convertidas e atualizadas para °F sem nova busca ou seleção.
- **AC06.2 — Given** que o clima atual e a previsão estão exibidos em Fahrenheit, **When**
  o usuário troca a unidade para Celsius, **Then** todas as temperaturas visíveis
  são convertidas e atualizadas para °C sem nova busca ou seleção.
- **AC06.3 — Given** que há temperaturas convertidas em diferentes partes da tela, **When**
  a unidade é alternada, **Then** os valores seguem a mesma regra de conversão e
  formatação em todas as partes da tela.

### RF07 — Indicar estados da operação

- **AC07.1 — Given** que a aplicação foi aberta e nenhuma cidade foi selecionada, **When**
  o usuário visualiza a tela inicial, **Then** o sistema informa que ainda não há
  cidade consultada.
- **AC07.2 — Given** que uma busca de cidade ou consulta meteorológica foi iniciada,
  **When** a resposta ainda não foi recebida, **Then** o sistema exibe um estado
  de carregamento perceptível.
- **AC07.3 — Given** que uma busca válida não encontra cidades, **When** a consulta é
  concluída, **Then** o sistema informa que não houve resultados e permite ao
  usuário corrigir ou refazer a busca.
- **AC07.4 — Given** que ocorre falha de rede, timeout, indisponibilidade da fonte ou
  resposta inválida, **When** o sistema processa a falha, **Then** exibe uma
  mensagem em pt-BR e oferece uma ação de recuperação, como tentar novamente ou
  realizar nova busca.
  - **AC07.5 — Given** que ocorre erro de validação da entrada, **When** o usuário envia o
    formulário, **Then** a mensagem aparece associada ao campo e nenhuma chamada
    externa é feita.
- **AC07.6 — Given** que um estado de carregamento, vazio ou erro está ativo, **When** o
  usuário visualiza a aplicação, **Then** não há erro não tratado nem dados
  meteorológicos apresentados sem uma cidade correspondente.

### RF08 — Permitir nova consulta

- **AC08.1 — Given** que uma previsão está sendo exibida, **When** o usuário busca e
  seleciona outra cidade, **Then** a aplicação substitui os dados pela previsão
  da nova cidade sem recarregar a página.
- **AC08.2 — Given** que a nova consulta meteorológica está em andamento, **When** o
  usuário visualiza a tela, **Then** o sistema não apresenta os dados da cidade
  anterior como se fossem da nova cidade.
- **AC08.3 — Given** que duas consultas são iniciadas em sequência, **When** a resposta
  da consulta mais antiga chega depois da resposta ou seleção mais recente,
  **Then** a resposta antiga não substitui os dados da cidade mais recente.

## Tabela de rastreabilidade

A matriz abaixo relaciona cada User Story aos critérios verificáveis que a
validam e aos requisitos não-funcionais que devem ser considerados na sua
implementação e nos testes.

| User Story | Acceptance Criteria | RNFs relevantes |
| --- | --- | --- |
| US01 — Buscar cidades | AC01.1, AC01.2, AC01.3, AC01.4 | RNF01, RNF02, RNF03, RNF04, RNF06, RNF07 |
| US02 — Selecionar uma cidade | AC02.1, AC02.2, AC02.3, AC02.4 | RNF01, RNF02, RNF03, RNF04, RNF06 |
| US03 — Consultar o clima atual | AC03.1, AC03.2 | RNF01, RNF02, RNF03, RNF05, RNF07 |
| US04 — Consultar a previsão de cinco dias | AC04.1, AC04.2, AC04.3, AC04.4 | RNF01, RNF02, RNF03, RNF05, RNF07 |
| US05 — Alternar unidade de temperatura | AC05.1, AC05.2, AC05.3 | RNF01, RNF02, RNF03 |
| US06 — Atualizar temperaturas sem nova busca | AC06.1, AC06.2, AC06.3 | RNF01, RNF02, RNF03 |
| US07 — Entender os estados da operação | AC07.1, AC07.2, AC07.3, AC07.4, AC07.5, AC07.6 | RNF01, RNF02, RNF03, RNF04, RNF06, RNF08 |
| US08 — Fazer uma nova consulta | AC08.1, AC08.2, AC08.3 | RNF01, RNF02, RNF03, RNF04, RNF08 |

## Non-Functional Requirements

### RNF01 — Responsividade e usabilidade mobile

- A experiência deve funcionar em smartphones, tablets e desktops, mantendo os
  fluxos de busca, seleção, leitura e alternância utilizáveis.
- Conteúdo essencial não pode ser ocultado, cortado ou exigir rolagem
  horizontal em telas suportadas.
- Controles de toque devem ter área mínima de 44 x 44 CSS px e espaçamento
  suficiente para evitar acionamentos acidentais.

### RNF02 — Acessibilidade

- A interface deve usar estrutura semântica, labels associados e nomes
  acessíveis para campos, botões, resultados e alternância de unidade.
- Todos os fluxos principais devem ser operáveis por teclado, com foco visível
  e ordem de navegação coerente.
- Loading, erro, vazio e atualização de resultados devem ser comunicados a
  tecnologias assistivas sem depender apenas de cor ou posição visual.
- O contraste e a apresentação visual devem ser compatíveis com o nível de
  conformidade definido para o produto.

### RNF03 — Desempenho percebido

- A aplicação deve dar feedback imediato ao iniciar uma busca e manter a
  interface responsiva durante a espera da rede.
- A alternância entre unidades deve atualizar a apresentação sem nova chamada
  externa e sem espera perceptível.
- Metas quantitativas de carregamento e busca permanecem pendentes de definição
  no Open Question 1.

### RNF04 — Confiabilidade e resiliência

- Falhas de rede, timeout, limite do provedor e respostas incompletas não podem
  quebrar a aplicação.
- Requisições obsoletas devem ser canceladas ou ignoradas para evitar dados fora
  de ordem.
- Retries, quando adotados, devem ser limitados, com backoff, e não podem criar
  loops ou excesso de requisições.

### RNF05 — Atualidade e transparência dos dados

- A aplicação deve usar dados recentes disponibilizados pela fonte e indicar o
  horário de referência ou atualização quando essa informação estiver
  disponível.
- Dados antigos exibidos após uma falha devem ser claramente identificados;
  contudo, o uso de cache ainda depende de decisão de produto.

### RNF06 — Segurança e privacidade

- A comunicação com serviços externos deve usar HTTPS em ambientes de
  produção.
- A aplicação não deve exigir autenticação nem coletar dados pessoais para o
  fluxo principal.
- A entrada do usuário deve ser validada e tratada sem permitir injeção ou
  exposição indevida de conteúdo.
- Logs operacionais não devem expor dados sensíveis.

### RNF07 — Compatibilidade

- A aplicação deve funcionar nos navegadores e sistemas operacionais móveis e
  desktop definidos como suportados pelo negócio.
- A matriz de versões mínimas e dispositivos suportados permanece em aberto.

### RNF08 — Manutenibilidade e observabilidade

- Apresentação, regras de negócio, formatação e acesso à fonte de dados devem
  permanecer separáveis para permitir evolução e substituição do provedor.
- Erros, latência e falhas de rede devem ser observáveis para diagnóstico, sem
  registrar dados sensíveis em canais públicos.

## Edge Cases

- Entrada vazia, composta somente por espaços, excessivamente longa ou com
  caracteres inesperados.
- Erros de digitação, abreviações e nomes de cidade com acentos.
- Nenhum resultado, um resultado ou muitos resultados para a mesma busca.
- Cidades homônimas em países ou regiões diferentes.
- Usuário inicia nova busca enquanto a anterior ainda está carregando.
- Resposta lenta, timeout, perda de conexão ou indisponibilidade do Open-Meteo.
- Resposta HTTP malsucedida, JSON inválido, campos obrigatórios ausentes ou
  valores meteorológicos fora do formato esperado.
- Dados de previsão com menos de cinco dias disponíveis.
- Temperatura negativa, zero, decimal, extremamente alta ou ausente.
- Condição meteorológica sem descrição traduzida ou código desconhecido.
- Mudança de unidade durante carregamento ou após erro.
- Virada de dia e diferença entre o fuso do dispositivo e o da cidade
  consultada.
- Viewport estreito, zoom do navegador, teclado virtual e orientação móvel.
- Navegação integral por teclado, leitor de tela e ausência de suporte a hover.

## Assumptions

- O usuário possui conexão com a internet para obter ou atualizar dados.
- O limite de entrada da busca é 100 caracteres após a remoção de espaços nas
  extremidades.
- A fonte Open-Meteo oferece geocodificação e previsão para as localidades
  relevantes ao lançamento.
- A previsão diária significa hoje mais quatro dias seguintes.
- Celsius é a unidade inicial; a preferência não será persistida entre sessões
  nesta primeira versão, salvo decisão posterior.
- A conversão de unidade acontece na apresentação, usando dados meteorológicos
  internos em Celsius, e não requer nova consulta.
- Há somente uma cidade ativa por vez.
- O fluxo é anônimo e não exige login, autenticação ou armazenamento em servidor.
- Favoritos, histórico, cidade padrão e localização por GPS não fazem parte do
  fluxo inicial.
- Textos, datas e descrições da interface serão apresentados em pt-BR.
- A primeira versão não oferece modo offline completo.
- A fonte é responsável pela precisão meteorológica; o produto apresenta os
  dados como previsão/estimativa, não como garantia.

## Risks

| Risco | Probabilidade | Impacto | Mitigação |
| --- | --- | --- | --- |
| Lentidão, indisponibilidade ou rate limiting do Open-Meteo | Média | Alto | Timeout, retries controlados, mensagens acionáveis, isolamento da integração e monitoramento. |
| Cidades homônimas levam à seleção incorreta | Alta | Alto | Mostrar país e região/estado e exigir seleção explícita do resultado. |
| Resposta da fonte muda ou contém campos ausentes | Média | Médio | Validar contrato, tratar dados parciais e cobrir cenários de erro. |
| Dados exibidos em fuso ou data incorretos | Média | Médio | Usar o fuso da localidade e testar viradas de dia e viagens. |
| Conversão ou arredondamento inconsistente | Baixa | Médio | Centralizar a regra e validar valores-limite. |
| Acessibilidade insuficiente exclui usuários | Média | Alto | Semântica, teclado, foco, contraste, tecnologias assistivas e auditoria de acessibilidade. |
| Expectativa de funcionamento offline | Baixa | Médio | Informar dependência de rede e comunicar falhas sem apresentar dados como atuais. |
| Crescimento de escopo para contas, favoritos ou localização | Média | Alto | Manter o escopo inicial e registrar extensões como backlog. |
| Cobertura, quota, licença, SLA ou atribuição do provedor inadequados | Média | Alto | Confirmar termos antes do lançamento e documentar limites operacionais. |

## Out of Scope

- Autenticação, contas de usuário e administração.
- Persistência em servidor, histórico, favoritos ou cidade padrão.
- Detecção automática de localização, GPS e permissões de localização.
- Consulta simultânea de várias cidades.
- Previsão horária detalhada, alertas, notificações e avisos meteorológicos.
- Modo offline completo ou garantia de atualização sem conexão.
- Integração com calendários, mapas, roupas, transporte ou outros serviços.
- Compartilhamento de consultas e URLs personalizadas.
- Internacionalização além de pt-BR e suporte explícito a outros idiomas.
- Analytics, personalização avançada e perfil comportamental, até definição de
  requisitos de privacidade e consentimento.

## Open Questions

1. Qual é o público prioritário e qual o critério de sucesso quantitativo do
   produto após o lançamento?
2. Qual meta de tempo deve ser usada para carregamento inicial, busca e
   atualização, e em quais condições de rede será medida?
3. Quais países, localidades, navegadores, sistemas operacionais, tamanhos de
   tela e versões mínimas serão oficialmente suportados?
4. A busca deve aceitar apenas nome de cidade ou também país, região, código
   postal e coordenadas? Deve haver mínimo de caracteres, debounce ou correção?
5. Quais campos adicionais são necessários no clima atual e na previsão, como
   sensação térmica, chuva, probabilidade, vento, umidade, pressão e UV?
6. A preferência de Celsius/Fahrenheit deve ser persistida localmente entre
   sessões?
7. Quando os dados devem ser atualizados: somente após nova busca, por ação
   manual, ao retornar à página ou em intervalo automático?
8. É permitido exibir cache ou dados antigos durante uma falha? Qual o prazo e
   qual aviso deve acompanhar esses dados?
9. Quais timeout, número de retries, política de cancelamento e ações de
   recuperação são esperados?
10. Qual é a cobertura, quota, SLA, licença e exigência de atribuição do
    Open-Meteo para o uso pretendido?
11. Como tratar campos contraditórios, ausentes ou códigos meteorológicos sem
    tradução na fonte?
12. O requisito de acessibilidade é WCAG 2.2 AA? Quais leitores de tela e
    tecnologias assistivas precisam ser testados?
13. Quais eventos, logs e métricas serão coletados, por quanto tempo e sob quais
    regras de consentimento, anonimização e retenção?
14. Existe requisito de CSP, limite de entrada, proteção contra abuso ou outra
    política de segurança específica?
15. Quem aprova conteúdo, parâmetros meteorológicos, acessibilidade e decisões
    sobre incidentes? Existe prazo, orçamento ou restrição de hospedagem para o
    lançamento?