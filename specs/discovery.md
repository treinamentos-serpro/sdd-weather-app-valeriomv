# Discovery — Aplicação de Previsão do Tempo

## Contexto

A empresa solicitou uma aplicação de previsão do tempo para permitir que usuários consultem rapidamente as condições meteorológicas de cidades de seu interesse. A experiência principal deve cobrir a busca por cidade, a visualização do clima atual e a consulta da previsão para os próximos cinco dias.

O produto deve ser acessível em dispositivos móveis e oferecer alternância entre Celsius e Fahrenheit, atendendo usuários com diferentes preferências e localidades. O briefing define o objetivo e as capacidades essenciais, mas ainda não detalha fontes de dados, regras de negócio, critérios de qualidade ou público prioritário.

## Personas

### Persona 1 — Ana, profissional em deslocamento urbano
- Objetivo principal: verificar rapidamente se precisa levar guarda-chuva, jaqueta ou roupa leve antes de sair de casa ou durante o expediente.
- Contexto de uso: uso principal em mobile, em trânsito, em momentos curtos de consulta, com atenção às condições do clima local e às próximas horas.
- Métrica de sucesso: conseguir consultar o clima atual em menos de 10 segundos e tomar a decisão de roupa ou deslocamento sem precisar abrir outros apps ou sites.

### Persona 2 — Carlos, viajante em viagem de negócios ou lazer
- Objetivo principal: planejar o dia e escolher o que levar para a cidade visitada, incluindo temperatura, condição do tempo e previsão de alguns dias.
- Contexto de uso: uso em mobile durante viagens e, ocasionalmente, em desktop ao revisar a previsão antes de sair de casa ou ao preparar uma agenda.
- Métrica de sucesso: encontrar a cidade correta com poucos toques, entender a previsão dos próximos cinco dias e reduzir a chance de se preparar de forma inadequada para o clima local.

### Persona 3 — Beatriz, estudante e rotina diária
- Objetivo principal: acompanhar a previsão para organizar rotina, estudo, deslocamento e rotina ao ar livre com previsibilidade.
- Contexto de uso: uso híbrido entre mobile e desktop, com consultas frequentes ao longo da semana, muitas vezes em casa ou no trabalho, mas também em deslocamento.
- Métrica de sucesso: usar o app como referência confiável para planejamento semanal, tendo uma experiência clara, rápida e sem confusão na alternância de unidades ou interpretação dos dados.

## Revisão da classificação dos requisitos

A lista original contém um item classificado como funcional, mas que, na prática, descreve uma qualidade de experiência e deve ser tratado como requisito não-funcional. A classificação correta foi revisada abaixo.

| Código | Requisito | Classificação correta | Observação |
| --- | --- | --- | --- |
| RF01 | Buscar cidades | Funcional | Ação direta do usuário e comportamento do sistema. |
| RF02 | Selecionar uma cidade | Funcional | Recurso de interação e escolha do resultado. |
| RF03 | Exibir clima atual | Funcional | Apresenta dados meteorológicos consultados. |
| RF04 | Exibir previsão de cinco dias | Funcional | Entrega de funcionalidade principal do produto. |
| RF05 | Alternar unidade de temperatura | Funcional | Comando explícito do usuário. |
| RF06 | Atualizar valores ao trocar a unidade | Funcional | Requer transformação e atualização da interface. |
| RF07 | Indicar estados da operação | Funcional | Define mensagens e feedbacks de uso do sistema. |
| RF08 | Permitir nova consulta | Funcional | Fluxo de busca subsequente sem recarga. |
| RF09 | Preservar a usabilidade em dispositivos móveis | Não-funcional | Descreve qualidade de uso, responsividade e experiência em telas pequenas; não é um comportamento de negócio em si. |
| RNF01 | Responsividade | Não-funcional | Qualidade de adaptação do layout e dos controles. |
| RNF02 | Acessibilidade | Não-funcional | Qualidade de uso para diferentes perfis de usuário. |
| RNF03 | Desempenho percebido | Não-funcional | Atende à sensação de fluidez e rapidez. |
| RNF04 | Confiabilidade e resiliência | Não-funcional | Qualidade da estabilidade do sistema frente a falhas. |
| RNF05 | Atualidade dos dados | Não-funcional | Define freshness e validade da informação exibida. |
| RNF06 | Segurança e privacidade | Não-funcional | Critério de proteção de dados e comunicação segura. |
| RNF07 | Compatibilidade | Não-funcional | Requisito de navegadores e dispositivos suportados. |
| RNF08 | Manutenibilidade | Não-funcional | Qualidade de arquitetura e evolução do software. |

### Itens classificados incorretamente

- RF09: foi classificado como funcional, mas é um requisito de qualidade de experiência em mobile. O melhor posicionamento é como requisito não-funcional, mais especificamente de responsividade e usabilidade mobile.

## Requisitos Funcionais

### RF01 — Buscar cidades

O sistema deve permitir que o usuário informe o nome de uma cidade e execute uma busca.

### RF02 — Selecionar uma cidade

O sistema deve apresentar resultados compatíveis com a busca para que o usuário selecione a cidade desejada, especialmente quando houver cidades com nomes iguais ou semelhantes.

### RF03 — Exibir clima atual

Após a seleção de uma cidade, o sistema deve exibir as condições meteorológicas atuais, incluindo no mínimo temperatura e uma descrição compreensível das condições do tempo.

### RF04 — Exibir previsão de cinco dias

O sistema deve exibir a previsão meteorológica dos cinco dias seguintes para a cidade selecionada, com as informações relevantes definidas na especificação detalhada.

### RF05 — Alternar unidade de temperatura

O sistema deve permitir alternar a exibição de temperaturas entre graus Celsius (°C) e graus Fahrenheit (°F).

### RF06 — Atualizar valores ao trocar a unidade

Ao alternar a unidade, o sistema deve atualizar todas as temperaturas exibidas de forma consistente, sem exigir que o usuário refaça a busca.

### RF07 — Indicar estados da operação

O sistema deve comunicar ao usuário, de forma compreensível, quando:

- uma busca ou consulta está em andamento;
- nenhuma cidade foi encontrada;
- ocorreu uma falha ao buscar dados;
- ainda não há uma cidade selecionada para exibir.

### RF08 — Permitir nova consulta

O usuário deve poder pesquisar outra cidade a partir da aplicação sem precisar recarregar a página.

## Requisitos Não-Funcionais

### RNF01 — Responsividade

A aplicação deve adaptar layout, controles, tipografia e conteúdo para dispositivos móveis e telas maiores, mantendo legibilidade e facilidade de interação.

### RNF02 — Acessibilidade

A interface deve utilizar elementos e rótulos semânticos, possuir contraste adequado, permitir navegação por teclado e expor estados e controles de forma compatível com tecnologias assistivas.

### RNF03 — Desempenho percebido

A aplicação deve fornecer feedback imediato durante buscas e evitar bloquear a interface enquanto aguarda dados externos. O tempo máximo aceitável para carregamento deve ser definido pelo negócio e validado em condições de rede representativas.

### RNF04 — Confiabilidade e resiliência

Falhas de rede, indisponibilidade da fonte de dados, respostas inválidas e buscas sem resultado devem ser tratados sem quebrar a aplicação e com mensagem acionável para o usuário.

### RNF05 — Atualidade dos dados

As informações exibidas devem indicar ou respeitar a frequência de atualização da fonte meteorológica adotada. O limite de tolerância para dados desatualizados precisa ser definido.

### RNF06 — Segurança e privacidade

A aplicação deve minimizar a coleta de dados pessoais. Entradas de busca devem ser tratadas com segurança e a comunicação com serviços externos deve ocorrer por HTTPS quando aplicável.

### RNF07 — Compatibilidade

A aplicação deve funcionar nas versões de navegadores e sistemas operacionais móveis e desktop suportadas pela empresa, que ainda precisam ser formalmente definidas.

### RNF08 — Manutenibilidade

A solução deve manter separadas a apresentação, a lógica de negócio e a integração com a fonte de dados, permitindo evolução e substituição do provedor meteorológico.

### RNF09 — Performance de carregamento e interação

A aplicação deve responder em tempo aceitável para buscas, renderização da tela e alternância de unidade, especialmente em redes móveis lentas. O tempo alvo deve ser definido por SLA interno e validado com medição em cenários reais de uso.

### RNF10 — Acessibilidade WCAG e suporte a tecnologias assistivas

A interface deve atender aos princípios de acessibilidade, incluindo contraste suficiente, foco visível, navegação por teclado, labels e estados semânticos, além de suporte adequado a leitores de tela e dispositivos assistivos.

### RNF11 — Responsividade e adaptação multi-dispositivo

A aplicação deve manter legibilidade, toque adequado e organização visual em smartphones, tablets e desktops, sem ocultar conteúdo essencial nem quebrar os principais fluxos de uso.

### RNF12 — Disponibilidade e tolerância a falhas

A aplicação deve manter operação aceitável mesmo com falhas transitórias de rede ou indisponibilidade temporária da API meteorológica, utilizando retries controlados, fallback de mensagem e recuperação automática das consultas.

### RNF13 — Observabilidade e monitoramento operacional

A solução deve registrar erros, falhas de rede, latência e comportamentos anômalos para permitir diagnóstico rápido e suporte ao atendimento, sem expor dados sensíveis em logs públicos.

## Riscos

Os riscos do projeto foram categorizados em **técnicos** e de **produto**, avaliados quanto à probabilidade e ao impacto, e acompanhados de suas respectivas estratégias de mitigação.

| Categoria | Risco | Probabilidade | Impacto | Estratégia de Mitigação |
| --- | --- | --- | --- | --- |
| Técnico | Indisponibilidade, lentidão ou limite de requisições (rate limiting) da API meteorológica | Média | Alto | Implementar tratamento de erros resiliente, exibição de mensagens amigáveis, timeout, retries controlados e isolamento da integração em camada de serviço. |
| Técnico | Conexão móvel lenta, instável ou com perda de pacotes | Alta | Médio | Exibir indicadores visuais de carregamento claros (loading state), otimizar payload, cancelar requisições obsoletas e tratar timeouts de rede. |
| Técnico | Inconsistência ou campos ausentes no contrato de dados da API | Média | Médio | Validar a resposta da API na camada de serviço (parsers/schemas), aplicar valores default/fallbacks e realizar testes automatizados da integração. |
| Técnico | Imprecisão ou erros em conversões de temperatura (°C / °F) e arredondamentos | Baixa | Médio | Criar funções puras e centralizadas para conversão e formatação com cobertura de 100% por testes unitários. |
| Técnico | Problemas de acessibilidade (WCAG) impedindo uso por tecnologias assistivas | Média | Alto | Utilizar HTML semântico, atributos ARIA adequados, foco visível, navegação por teclado e executar testes com leitores de tela e linters. |
| Produto | Resultados ambíguos para cidades homônimas (nomes iguais em regiões/países diferentes) | Alta | Alto | Exibir informações complementares de desambiguação nos resultados da busca (país, estado/região e coordenadas). |
| Produto | Interpretação da previsão meteorológica como garantia matemática exata | Média | Baixo | Incluir linguagem amigável, horário/data de referência dos dados e indicação de que se trata de uma previsão/estimativa. |
| Produto | Divergência no fuso horário entre a localidade pesquisada e o dispositivo do usuário | Média | Médio | Normalizar e formatar datas considerando o fuso horário (timezone) da cidade consultada, garantindo exibição correta dos dias da semana. |
| Produto | Aumento descontrolado do escopo (scope creep) durante o desenvolvimento | Média | Alto | Manter foco nas especificações e planos definidos, registrar ideias futuras em backlog secundário e seguir o fluxo SDD rigorosamente. |
| Produto | Expectativa de funcionamento totalmente offline sem esclarecimento de limitações | Baixa | Médio | Indicar claramente a necessidade de conexão para atualizar os dados e apresentar mensagem clara quando a rede estiver indisponível. |

## Perguntas em Aberto e Impactos

As perguntas abaixo são lacunas do briefing, e não decisões implícitas. Cada
uma precisa de um responsável e de uma resposta antes de fechar a especificação.
O impacto descreve o que fica em risco se a decisão continuar em aberto.

| # | Pergunta em aberto | Impacto de seguir sem resposta |
| --- | --- | --- |
| 1 | Quem é o público prioritário e em qual contexto usa o produto: público geral, viajantes, pessoas decidindo a rotina ou equipes internas? | A equipe pode otimizar para o público errado, comprometendo priorização, linguagem, layout e critérios de sucesso. |
| 2 | Qual problema principal o produto deve resolver e qual é o fluxo mínimo de sucesso para o usuário? | O escopo pode crescer sem critério e não haverá base para decidir o que é essencial na primeira versão. |
| 3 | Em quais países e localidades o produto deve funcionar? | A cobertura de geocodificação, unidades, idiomas, fusos horários e formato de endereço pode ficar inadequada. |
| 4 | A busca aceita somente nome de cidade ou também país, estado/região, código postal e coordenadas? | O contrato de busca, o design do formulário e a capacidade de encontrar localidades com segurança permanecem indefinidos. |
| 5 | A busca acontece ao enviar o formulário ou enquanto o usuário digita? Existe mínimo de caracteres, debounce, correção de erros ou sugestão? | A experiência pode ficar lenta, gerar excesso de requisições e aumentar custo ou rate limiting do provedor. |
| 6 | Como cidades homônimas serão desambiguadas e quais dados aparecerão no resultado (país, estado, coordenadas, fuso)? | O usuário pode selecionar a localidade errada e receber uma previsão aparentemente válida, porém incorreta. |
| 7 | O que deve acontecer quando não houver resultados, a entrada estiver vazia ou a busca tiver erro de digitação? | Estados de vazio, validações, mensagens e testes não poderão ser definidos de forma consistente. |
| 8 | O produto deve detectar a localização atual do usuário? Em caso positivo, como tratar permissão negada, localização imprecisa e fallback manual? | Serão necessárias decisões de privacidade, permissões e UX, além de risco de mostrar o clima de um local não pretendido. |
| 9 | É necessário manter histórico, favoritos, cidade padrão ou múltiplas cidades? | A arquitetura de persistência, a navegação e o escopo de autenticação podem mudar depois de implementados. |
| 10 | “Previsão de cinco dias” inclui hoje ou os cinco dias completos seguintes? | A consulta à API, o número de cards, o cálculo das datas e a expectativa do usuário podem divergir. |
| 11 | A previsão será diária, horária ou terá as duas granularidades? | O modelo de dados, a densidade da interface, o volume de dados e a complexidade do produto ficam sem definição. |
| 12 | Qual fuso horário deve governar as datas e os horários exibidos: o da cidade consultada ou o do dispositivo? | O dia da previsão e o horário de atualização podem aparecer incorretos, especialmente em viagens e perto da meia-noite. |
| 13 | Quais campos são obrigatórios no clima atual e na previsão: mínima/máxima, sensação térmica, chuva, probabilidade, vento, umidade, pressão, UV e condição textual? | A equipe pode entregar uma tela insuficiente para o caso de uso ou coletar dados desnecessários. |
| 14 | Como condições meteorológicas, unidades de vento/precipitação e ícones serão traduzidos para pt-BR e Fahrenheit? | Termos inconsistentes ou conversões parciais reduzem compreensão e confiança nos dados. |
| 15 | Qual é a unidade padrão inicial e a preferência deve ser persistida entre sessões? | A primeira experiência e o comportamento após reabrir a aplicação podem surpreender o usuário; armazenamento e testes ficam indefinidos. |
| 16 | Quando e como os dados devem ser atualizados: somente em nova busca, por ação manual, automaticamente em intervalo definido ou ao retornar à página? | O produto pode exibir dados obsoletos, consumir quota excessiva ou atualizar a tela sem que o usuário espere. |
| 17 | É permitido exibir cache ou dados antigos quando a rede/API estiver indisponível? Por quanto tempo e com qual aviso? | A resiliência e a honestidade da informação não podem ser implementadas; o usuário pode interpretar dado antigo como atual. |
| 18 | Quais timeouts, quantidade de retries, cancelamento de busca anterior e ações de recuperação são esperados? | A interface pode travar, mostrar respostas fora de ordem ou repetir requisições excessivamente em redes instáveis. |
| 19 | Qual fonte de dados será usada, com qual cobertura, licença, quota, SLA, necessidade de chave e exigência de atribuição? | Custo, legalidade, arquitetura de integração e viabilidade do deploy podem mudar após o desenvolvimento. |
| 20 | Como serão tratados dados ausentes, contraditórios ou fora do formato esperado pelo provedor? | Uma alteração ou resposta parcial da API pode quebrar a interface ou levar a valores enganosos. |
| 21 | Qual é a meta de tempo para carregamento inicial, busca e alternância de unidade, e em quais condições será medida? | “Rápido” não será verificável e decisões de performance não terão critério objetivo. |
| 22 | Qual disponibilidade é esperada e existe requisito de operação durante indisponibilidade do provedor? | Não será possível dimensionar fallback, monitoramento, suporte ou investimento em resiliência. |
| 23 | Quais navegadores, sistemas operacionais, tamanhos de tela e versões mínimas são suportados? | Bugs de compatibilidade podem ser descobertos tarde, e a cobertura de testes ficará arbitrária. |
| 24 | Qual nível de conformidade de acessibilidade é exigido, por exemplo WCAG 2.2 AA, e quais tecnologias assistivas devem ser testadas? | A acessibilidade ficará subjetiva, podendo gerar exclusão de usuários e risco de não conformidade. |
| 25 | Quais dados serão coletados em analytics, logs e monitoramento? Há consentimento de cookies, retenção, anonimização e restrições de privacidade? | A implementação pode violar políticas internas ou legislação e deixar incidentes sem diagnóstico. |
| 26 | Há requisitos de segurança, CSP, limites de entrada, proteção contra abuso e atribuição pública ao provedor? | A aplicação pode expor usuários, infraestrutura ou credenciais, além de descumprir condições de uso da fonte. |
| 27 | A aplicação precisa de autenticação, administração, suporte ou compartilhamento de consultas? | O modelo de acesso, a persistência, os custos e o cronograma podem crescer inesperadamente. |
| 28 | Qual é o critério de sucesso do produto e como será medido após o lançamento? | Não será possível validar valor, comparar hipóteses ou decidir com evidência se o produto deve evoluir. |
| 29 | Quem é responsável por aprovar conteúdo, parâmetros meteorológicos, acessibilidade e decisões sobre incidentes? | Pendências podem bloquear o projeto e problemas em produção podem ficar sem dono. |
| 30 | Existe data de lançamento, orçamento, limite de escopo ou dependência de campanha, integração e hospedagem? | As decisões técnicas podem ser incompatíveis com prazo, custo ou restrições de entrega que só apareçam no final. |

## Decisões

As decisões abaixo fecham definições necessárias para avançar a especificação e
registram quais perguntas em aberto foram resolvidas.

### Fonte de dados: Open-Meteo, sem API key

- **Decisão:** a aplicação usará o Open-Meteo para geocodificação e previsão meteorológica, sem exigir chave de API.
- **Justificativa:** o provedor oferece os dados necessários para o escopo inicial e permite começar sem o gerenciamento de credenciais de acesso.
- **Perguntas resolvidas:** responde à pergunta 19 quanto à fonte e à necessidade de chave. Cobertura, quota, SLA, licença e atribuição ainda devem ser confirmados; também não elimina as decisões de tratamento de falhas da pergunta 20.

### Período de previsão: hoje + quatro dias

- **Decisão:** “5 dias” significa o dia atual mais os quatro dias seguintes.
- **Justificativa:** estabelece uma interpretação única para a quantidade de dias apresentada e evita divergência entre a expectativa do usuário e a consulta à API.
- **Perguntas resolvidas:** responde à pergunta 10 e orienta o cálculo das datas e a renderização dos cinco cards.

### Unidade padrão: Celsius

- **Decisão:** a aplicação exibirá temperaturas em Celsius (°C) inicialmente e continuará permitindo a alternância para Fahrenheit (°F).
- **Justificativa:** Celsius é a unidade mais adequada para a interface em pt-BR e mantém a conversão para Fahrenheit como opção de preferência do usuário.
- **Perguntas resolvidas:** responde à primeira parte da pergunta 15. A persistência da preferência entre sessões permanece fora desta decisão.

### Autenticação e persistência de servidor

- **Decisão:** a primeira versão não terá autenticação nem persistência de dados em servidor.
- **Justificativa:** mantém o fluxo principal simples, sem conta de usuário, backend de armazenamento ou gestão de dados pessoais.
- **Perguntas resolvidas:** responde à pergunta 27 e define, para a pergunta 9, que não haverá autenticação nem dados persistidos em servidor para histórico, favoritos ou cidade padrão. Esses recursos continuam fora do escopo inicial.

### Idioma da interface: pt-BR

- **Decisão:** todos os textos da interface serão apresentados em português do Brasil.
- **Justificativa:** garante uma experiência consistente para o público definido neste momento e estabelece o idioma de mensagens, datas e descrições meteorológicas.
- **Perguntas resolvidas:** responde à parte de idioma da pergunta 14. As regras específicas de tradução de condições, unidades de vento e precipitação ainda devem ser detalhadas.

## Suposições Provisórias

Estas hipóteses destravam o discovery, mas não substituem respostas do negócio.
Devem ser confirmadas ou convertidas em decisões explícitas na próxima etapa.

- A primeira versão terá uma única cidade consultada por vez.
- O usuário poderá iniciar a consulta sem criar uma conta ou fazer login.
- A entrada principal será o nome da cidade; localização por GPS, favoritos e histórico ficam fora do escopo inicial até decisão contrária.
- A fonte de dados oferecerá geocodificação e previsão atualizada para as localidades suportadas.
- O produto exibirá temperaturas em uma unidade por vez, com Celsius como padrão inicial caso o negócio não defina outro padrão.
- A conversão entre Celsius e Fahrenheit ocorrerá na apresentação e não exigirá uma nova consulta à fonte de dados.
- O período de cinco dias será exibido em uma visão resumida, adequada à leitura em dispositivos móveis.
- O usuário terá conexão com a internet para obter dados; não haverá modo offline completo na primeira versão.
- A interface será disponibilizada inicialmente em português do Brasil, salvo decisão de internacionalização.
- Não serão armazenados dados pessoais sensíveis; a busca por cidade será tratada como dado operacional e não como perfil do usuário.
- O produto deverá apresentar estados de carregamento, vazio e erro como parte do fluxo normal de uso.
