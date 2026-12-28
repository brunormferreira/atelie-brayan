# 🗺️ Roadmap — Pinta, Brayan!

Este documento organiza o que já está pronto e o que vem depois. A ordem prioriza **diversão para a criança**, **tranquilidade para os pais** e **qualidade de portfólio** (arquitetura, testes e acessibilidade).

## ✅ Concluído — v1.0

- [x] Quadro livre com pincel, arco-íris, carimbos, borracha e tamanhos de traço
- [x] Desenho salvo automaticamente, com desfazer/refazer e limite de traços
- [x] Livro de colorir com 8 figuras em SVG e progresso por figura
- [x] Preenchimento por região, borracha, desfazer e "colorir com mágica"
- [x] Sons sintetizados com Web Audio (sem arquivos) e botão de mudo persistente
- [x] Galeria local com lightbox, download e exclusão com confirmação
- [x] Painel "Para os pais" com explicações e limpeza de dados
- [x] Layout responsivo, safe areas, alvos de toque grandes e modo paisagem
- [x] Testes de stores e catálogo com Vitest, rodando no CI antes do deploy
- [x] Deploy automatizado no GitHub Pages com hash routing
- [x] Ícones PWA em PNG e manifest completo
- [x] Regiões do colorir e lightbox/diálogo navegáveis por teclado, com foco visível
- [x] Transições de rota suaves, sem piscar a barra de rolagem
- [x] Confete respeita `prefers-reduced-motion` e o toast tem entrada/saída suave

## ✅ Concluído — v1.1

- [x] Livro de colorir organizado em grupos (Clássicos e Veículos), com progresso por grupo e abertura automática no primeiro grupo incompleto
- [x] Seis novas figuras de veículos (trator, caminhão, escavadeira, ônibus, trem e avião), com o carro passando a fazer parte de Veículos
- [x] Grupos equilibrados com 8 figuras cada: chegaram a joaninha (Clássicos) e o barco (Veículos)
- [x] Limpeza do quadro com varredura arco-íris da esquerda para a direita, mantendo desfazer e salvamento automático
- [x] Botão "Limpar" ao lado da borracha no dock para disparar a varredura direto, sem diálogo; a lixeira do topo mantém a confirmação
- [x] Varredura adaptada para `prefers-reduced-motion` (limpeza instantânea) e bloqueio de toque/salvar durante a animação
- [x] Testes do catálogo e dos grupos atualizados (24 figuras em três grupos de 8 e 28 testes no total)
- [x] Novo grupo **Super-heróis** com 8 figuras de áreas grandes (super-herói, super-heroína, super-cãozinho, super-ursinho, robô herói, super-estrela, escudo e máscara)
- [x] Modo estrito do TypeScript (`strict` e `strictTemplates`) em todo o projeto
- [x] Áreas seguras horizontais respeitadas em retrato, paisagem, diálogos, galeria e seletor de figuras
- [x] Contraste AA nos pares principais, textos com no mínimo 12px, títulos preservados para leitores de tela e rótulos de som/cor atual mais claros

## ✅ Concluído — v1.2

- [x] PWA offline de verdade com `@angular/service-worker`: cache do app shell, chunks lazy, ícones e fontes locais
- [x] Fontes Baloo 2 e Nunito self-hosted (licenças OFL em `public/fonts/`), sem requisições ao Google Fonts
- [x] Instalação na tela inicial pelo painel dos pais (prompt nativo e instruções no iOS) e aviso para ativar atualização quando uma versão nova fica pronta
- [x] Tela offline de emergência com o mascote e botão "Tentar de novo" quando um chunk lazy não carrega
- [x] E2E offline real no Chromium e no WebKit: espera o service worker e o cache, corta a internet, recarrega, confere as fontes, desenha, salva e abre a galeria
- [x] Reset completo pelo painel dos pais: limpa o `localStorage`, desregistra o service worker e apaga o Cache Storage, com confirmação e aviso sobre o modo offline
- [x] Testes unitários do `PwaService`, da tela offline, do handler de erro de chunk e do painel dos pais (hoje são 84 testes)

## ✅ Concluído — v1.2.1

- [x] Checagem automática de atualização ao abrir o app, ao voltar do segundo plano e ao recuperar a internet
- [x] Aviso "Nova versão pronta!" na tela inicial, fora do painel dos pais, com botão "Atualizar agora"
- [x] Ativação automática segura quando a tela inicial fica ociosa, sem interromper desenho ou colorir e sem reinstalar
- [x] Atualização preserva os dados locais; fluxo coberto por testes unitários e E2E entre duas versões no Chromium e no WebKit
- [x] Testes unitários do fluxo de atualização (hoje são 91 testes)

## ✅ Concluído — Atividades de cognição (MVP)

- [x] Quarta aventura **Brincar de pensar** na home, exibindo desafios feitos e atividades completas
- [x] Rota própria `/atividades`, com seletor de 4 atividades e 17 desafios que retoma o primeiro desafio em aberto
- [x] **Quem combina?** (3 desafios de ligar pares) e **Conte e ligue** (contar grupinhos e ligar ao numeral, até 3 e até 5)
- [x] **Ligue os números**: conectar 1 → 2 → 3 → 4 → 5 para revelar seis desenhos (casinha, foguete, barquinho, peixinho, gatinho e balão), com "Mostrar o caminho"
- [x] **Siga a linha**: tracejar 6 caminhos em complexidade crescente (ondas, vale, arco, degraus e zigue-zagues) com Pointer Events, tolerância proporcional ao tabuleiro, suavização Catmull-Rom e "Mostrar o caminho" (instantâneo com `prefers-reduced-motion`)
- [x] Feedback calmo sem placar, cronômetro ou som de erro; tentativa que não combina volta e pode ser repetida; progresso local idempotente e sanitizado em `pinta-brayan:v1:activities:progress`
- [x] Botão **Recomeçar as brincadeiras** no seletor, com confirmação, zerando só o progresso dos desafios e preservando desenhos, cores e galeria
- [x] Testes unitários de catálogo, geometria, store, tabuleiros e páginas (hoje são 129) e E2E dos quatro tipos nos dois motores, incluindo teclado, recarregar, reset do progresso e offline

## ✅ Concluído — Grupo Dinossauros no colorir

- [x] Quarto grupo do livro de colorir, **Dinossauros**, com 8 figuras autorais em SVG (tiranossauro, tricerátops, estegossauro, braquiossauro, pterodáctilo, vulcão, ovo de dino e pegadas), 15 partes pintáveis grandes por figura e detalhes pequenos fora das regiões
- [x] Seletor com 4 grupos e 32 figuras no total, mantendo o progresso por figura e por grupo
- [x] Testes unitários de catálogo/grupos atualizados (hoje são 130) e novo fluxo E2E de escolher, colorir, recarregar e completar uma figura de dinossauro nos dois motores

## ✅ Concluído — Grupo Fundo do mar e seletor em linhas

- [x] Quinto grupo do livro de colorir, **Fundo do mar**, com 8 figuras autorais em SVG (polvo, tartaruga, caranguejo, baleia, golfinho, peixe-palhaço, estrela-do-mar e concha), 15 partes pintáveis grandes por figura e detalhes pequenos decorativos fora das regiões
- [x] Seletor de grupos com cartões retangulares (emoji, nome, subtítulo e progresso) que quebram em novas linhas em vez de rolar na horizontal: duas colunas no celular (a última ímpar ocupa a linha inteira) e até cinco cartões lado a lado no desktop, mantendo o destaque do grupo ativo
- [x] Catálogo com 5 grupos e 40 figuras no total, testes unitários de catálogo/grupos atualizados (hoje são 131) e novo fluxo E2E de escolher, colorir, recarregar e completar uma figura do fundo do mar nos dois motores

## ✅ Concluído — Grupo Unicórnios e dados por grupo

- [x] Sexto grupo do livro de colorir, **Unicórnios**, com 8 figuras autorais em SVG (unicórnio, unicórnio alado, unicórnio bebê, narval, arco-íris, estrela cadente, lua sonhadora e coração mágico), 15 partes pintáveis grandes por figura e detalhes pequenos decorativos fora das regiões
- [x] Catálogo dividido por grupo: modelo em `coloring-page.model.ts`, categorias em `coloring-categories.ts`, arte de cada grupo em `data/coloring-pages/<grupo>.ts` e `data/coloring-pages/index.ts` apenas agregando e extraindo as regiões
- [x] Catálogo com 6 grupos e 48 figuras no total, testes unitários de catálogo/grupos atualizados (hoje são 132) e novo fluxo E2E de escolher, colorir, recarregar e completar uma figura de unicórnio nos dois motores

## ✅ Concluído — Fluxo de release por tag

- [x] Deploy do GitHub Pages disparado por `push` de tags `v*`, mantendo o disparo manual (`workflow_dispatch`)
- [x] Versão do app resolvida pela tag no momento do build (`scripts/app-version.mjs` → `app-version.generated.ts` → `APP_INFO.version`), sem bump manual em `package.json` ou `app-info.ts`
- [x] Checks de formatação, lint, testes do script de versão, testes unitários e E2E continuam obrigatórios antes do deploy
- [x] Builds locais seguem funcionando com a tag mais recente ou a versão de `package.json` como reserva; tags fora de `vX.Y.Z` falham com mensagem clara
- [x] Documentação de release atualizada no README

**Por quê:** a tag vira a fonte da verdade da versão publicada e do commit implantado; sem tag nova, nada é publicado.

## ✅ Concluído — Grupo Castelo no colorir

- [x] Sétimo grupo do livro de colorir, **Castelo**, com 8 figuras autorais em SVG (castelo, poço dos desejos, cavaleiro, dragão, fada, mago, coroa e carruagem), 15 partes pintáveis grandes por figura e detalhes pequenos decorativos fora das regiões
- [x] Categoria registrada em `coloring-categories.ts`, arte própria em `data/coloring-pages/castelo.ts` e lista agregada em `PAGES_BY_CATEGORY`
- [x] Catálogo com 7 grupos e 56 figuras no total, testes unitários de catálogo/grupos atualizados e novo fluxo E2E de escolher, colorir, recarregar e completar uma figura do castelo nos dois motores

## ✅ Concluído — Classificar e guardar

- [x] Quinta atividade de cognição, **Classificar e guardar**, com 4 desafios: por cor, por tamanho, frutas e bichos, roupas e brinquedos
- [x] Potes grandes com itens que podem ser guardados tocando (selecionar e tocar no pote) ou arrastando com Pointer Events; soltar no pote errado devolve o item com calma, sem som de erro ou perda de progresso
- [x] Alternativa por teclado (Enter/Espaço nos botões), status acessível com `aria-live`, alvos de toque grandes e animações desligadas com `prefers-reduced-motion`
- [x] Progresso local idempotente em `pinta-brayan:v1:activities:progress`, compatível com dados já salvos e incluído no **Recomeçar as brincadeiras**
- [x] Seletor com 5 atividades e 21 desafios, resumo da home atualizado e testes unitários/E2E do fluxo de toque e arrasto nos dois motores

## 🎯 Próximos passos

### 1. Mais conteúdo para colorir

- [ ] Novos grupos temáticos: fazenda, espaço
- [ ] Mais veículos (moto, bicicleta, helicóptero) no grupo que já existe
- [ ] Figuras sazonais (Natal, Páscoa, festa junina)
- [ ] Indicação visual de "novidade" no seletor
- [x] Miniaturas coloridas mostrando o progresso real da criança

**Por quê:** conteúdo é o que traz a criança de volta. A estrutura `data-region` já permite adicionar páginas sem tocar na store.

### 2. Camada de adesivos

- [ ] Arrastar e soltar adesivos sobre a figura colorida
- [ ] Adesivos autorais em SVG (olhos, chapéus, estrelas, balões)
- [ ] Desfazer/refazer compartilhado com os preenchimentos
- [ ] Exportação incluindo os adesivos

**Por quê:** dá agência criativa sem exigir coordenação motora fina de desenhar.

### 3. Atividades de cognição (inspiração Montessori) — próximos ciclos

O MVP de ligar pares, ligar números, seguir caminhos, contar/ligar quantidades e classificar/guardar já está no ar. Para os próximos ciclos, mantendo a mesma calma e o mesmo cuidado com o erro, ficam:

- [ ] **Sequências e noções básicas:** completar sequências simples (1-2-1-2), ordenar do menor ao maior, igual/diferente, dentro/fora
- [ ] Mais desafios nos cinco tipos já existentes (novos pares, desenhos, caminhos, contagens e potes)
- [ ] Instrução também por ícone/som e novos temas visuais nos tabuleiros, sem depender só de texto ou cor

**Princípios Montessori e de UX infantil (já aplicados no MVP):**

- [x] Controle do erro na própria atividade: peça que não combina volta com calma, sem som de erro, "xis" ou perda de progresso; errar vira nova tentativa
- [x] Uma atividade por tela, texto mínimo e instrução curta; a criança escolhe e repete quando quiser
- [x] Do concreto ao abstrato, com poucos elementos no começo e uma habilidade isolada por atividade
- [x] Alvos de toque bem maiores que 44px para pontos/linhas, tolerância generosa no tracejo e alternativa por teclado/toque
- [x] Feedback suave por som, brilho e movimento, respeitando `prefers-reduced-motion` e sem depender só de cor
- [x] Progresso guardado só no aparelho com o prefixo `pinta-brayan:v1:`, compatível com os dados já existentes

**Arquitetura entregue:**

- [x] Nova rota lazy (`/atividades`) e card como quarta aventura na home
- [x] Catálogo declarativo de atividades (tipo, instrução, elementos) separado dos componentes de apresentação
- [x] Store própria (`ActivitiesStore`) com signals, persistência à prova de falhas e testes de progresso
- [x] SVG inline + Pointer Events para conectar/tracejar; sons no `AudioService`; nenhum recurso externo
- [x] Testes unitários de catálogo/store/componentes e E2E dos tipos de atividade no Chromium e no WebKit, incluindo offline e recarregar

**Por quê:** amplia o app de "criar" para "brincar de pensar", com atividades adequadas à idade, offline, acessíveis e alinhadas ao cuidado de não frustrar a criança.

### 4. Qualidade e acessibilidade

- [x] Testes E2E com Playwright no Chromium e no WebKit: desenhar, colorir, salvar, recarregar, apagar, brincar de pensar (pares, números, tracejo, contagem e classificação), reset completo, PWA offline real, atualização sem reinstalar entre duas versões e tela de emergência
- [x] Mais testes unitários de componentes e serviços, além de casos de borda das stores (hoje são 143 testes, mais os testes do script de versão)
- [x] Navegação por teclado e foco visível nas regiões, diálogos e lightbox
- [x] Rótulos e instruções para leitores de tela nas regiões do colorir
- [x] Revisar `prefers-reduced-motion` em confetes e animações
- [x] Varredura final de alvos de toque: controles compactos ajustados para pelo menos 44px
- [x] Avisar quando a galeria remover a obra mais antiga por atingir o limite de 12 ou por falta de espaço
- [x] Encerrar a promise da varredura do quadro ao destruir o componente
- [x] Mensagem de erro específica quando a galeria não conseguir salvar a obra
- [x] Scripts de lint e de verificação de formatação no CI
- [ ] Testes em iOS Safari e Android Chrome reais (a suíte roda em Chromium e WebKit com viewport móvel, mas ainda falta validação em aparelho físico)

### 5. Proteções extras para os pais

- [ ] "Modo pais" com toque longo para evitar exclusões acidentais
- [ ] Exportar/importar todas as obras em um arquivo JSON
- [ ] Indicador de espaço usado no armazenamento
- [ ] Migração versionada dos dados locais

## 🌱 Médio prazo

- [ ] **Histórias para colorir:** sequência de 3–4 figuras com uma pequena narração e final surpresa
- [ ] **Voz em português:** nomes das cores e formas via `SpeechSynthesis`, sem arquivos externos
- [ ] **Desenho multitoque:** duas crianças pintando ao mesmo tempo no mesmo tablet
- [ ] **Imprimir a obra:** layout A4 com moldura e assinatura do artista
- [ ] **Fundos e texturas:** papel pontilhado, céu, grama, espaço
- [ ] **Temas sazonais** que trocam cores e enfeites da home
- [ ] **Coleção de conquistas** discreta (ex.: "coloriu 5 figuras"), sem pressão ou notificações

## 🔭 Longo prazo / experimentos

- [ ] Sincronização opcional entre aparelhos via arquivo (sem servidor)
- [ ] Modo "dois jogadores" local com tabuleiro compartilhado
- [ ] Internacionalização PT/EN/ES
- [ ] Figuras criadas pela comunidade com um formato aberto de SVG
- [ ] Analytics local, opt-in e anônimo para os pais entenderem o uso

## 🧹 Dívidas técnicas conhecidas

- A galeria usa JPEG em `localStorage` e tem limite de 12 obras. Para crescer, migrar para **IndexedDB** com compressão e miniaturas.
- Os ícones PNG do manifest são gerados manualmente a partir de `favicon.svg`; vale um script `npm run icons`.
- Cobertura de testes unitários e E2E já inclui stores, serviços, componentes e os fluxos principais; testes de interação em aparelhos reais (iOS Safari e Android Chrome) ainda são manuais.
- O orçamento de estilos por componente precisou subir para acomodar as telas ricas; revisar se algum SCSS pode virar utilitário global.
- O `ColoringArt` aplica `fill` de forma imperativa por design; se a complexidade crescer, avaliar um renderer baseado em template com `@for`.
- O service worker só é registrado no build de produção; para testar offline localmente é preciso servir `dist/` (o `npm run e2e` já builda e serve) ou usar o app publicado.

## 📌 Critérios de "pronto" para cada entrega

1. Funciona no celular em retrato e paisagem, com toque e mouse.
2. Não quebra com som desligado, storage cheio ou modo privado.
3. Tem teste automatizado para a regra de estado envolvida.
4. Passa em `npm run build`, `npm run test:ci` e `npm run e2e`.
5. O README e este roadmap continuam contando a verdade.
