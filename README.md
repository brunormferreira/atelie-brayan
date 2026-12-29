# 🎨 Pinta, Brayan!

> Um ateliê digital para pequenos artistas: quadro livre, livro de colorir, brincadeiras para pensar, sons fofos e uma galeria para guardar as obras.

Feito com **Angular 22**, **signals** e muito carinho para o Brayan, de 3 anos. A interface foi desenhada para dedinhos curiosos: botões grandes, pouca leitura, cores alegres e nenhuma forma de errar.

![Pinta, Brayan! — tela inicial](docs/screenshots/home.jpg)

## ✨ O que tem dentro

| Quadro livre                               | Grupos e figuras                                 | Uma figura pronta                              |
| ------------------------------------------ | ------------------------------------------------ | ---------------------------------------------- |
| ![Quadro livre](docs/screenshots/draw.jpg) | ![Grupos e figuras](docs/screenshots/picker.jpg) | ![Trator colorido](docs/screenshots/color.jpg) |

- **Quadro livre** — pincel, arco-íris, 10 carimbos (⭐ ❤️ 🦋 🌸 🐟 🚀 🍓 🌈 🐱 ⚽), borracha e três tamanhos de traço. O desenho é salvo sozinho enquanto você pinta, com desfazer/refazer e até 240 traços por obra. Ao lado da borracha, o botão **Limpar** solta uma linha arco-íris que varre o quadro da esquerda para a direita sem confirmação — e a limpeza continua desfazível. O ícone de lixeira no topo faz a mesma varredura, mas pergunta antes.
- **Livro de colorir** — 72 figuras desenhadas à mão em SVG, organizadas em nove grupos de 8: **Clássicos** (peixinho, foguete, flor, borboleta, gatinho, casinha, sorvete e joaninha), **Veículos** (carro, trator, caminhão, escavadeira, ônibus, trem, avião e barco), **Super-heróis** (super-herói, super-heroína, super-cãozinho, super-ursinho, robô herói, super-estrela, escudo e máscara), **Dinossauros** (tiranossauro, tricerátops, estegossauro, braquiossauro, pterodáctilo, vulcão, ovo de dino e pegadas), **Fundo do mar** (polvo, tartaruga, caranguejo, baleia, golfinho, peixe-palhaço, estrela-do-mar e concha), **Unicórnios** (unicórnio, unicórnio alado, unicórnio bebê, narval, arco-íris, estrela cadente, lua sonhadora e coração mágico), **Castelo** (castelo, poço dos desejos, cavaleiro, dragão, fada, mago, coroa e carruagem), **Fazenda** (celeiro, vaca, porco, galinha, cavalo, ovelha, pato e espantalho) e **Espaço** (astronauta, planeta, disco voador, cometa, satélite, alienígena, robô espacial e constelação) — cada figura com 13 a 15 partes pintáveis grandes e detalhes pequenos decorativos; as figuras de Fazenda e Espaço têm 15 partes cada. O seletor abre no primeiro grupo com figuras para terminar, mostra o progresso de cada grupo e organiza os grupos em cartões retangulares com emoji, nome, subtítulo e contagem que quebram em novas linhas no celular e no desktop. Cada parte é tocável, tem progresso próprio e a cor fica guardada por figura. Inclui borracha, desfazer e o botão mágico que pinta tudo de uma vez.
- **Galeria** — salva até 12 obras em JPEG, abre em tela cheia, permite baixar e apagar com confirmação. Nada sai do aparelho.
- **Brincar de pensar** — seis atividades de cognição inspiradas em Montessori, com 25 desafios curtos e instrução em uma frase: **Quem combina?** (ligar cada bicho à comida e cada fruta à cor), **Ligue os números** (tocar de 1 a 5 em ordem para revelar seis desenhos: casinha, foguete, barquinho, peixinho, gatinho e balão), **Siga a linha** (tracejar com o dedo seis caminhos em complexidade crescente: da abelha até a flor, do cachorro até o osso, da estrela até a lua, do peixinho até o mar, do coelho até a cenoura e da joaninha até a folha), **Conte e ligue** (contar grupinhos e ligá-los ao numeral, até 3 e até 5), **Classificar e guardar** (guardar por cor, tamanho, frutas e bichos ou roupas e brinquedos em potes grandes, tocando ou arrastando cada coisa até o lugar certo) e **Sequências e noções** (descobrir o que vem depois em 🍎 🍌 🍎 🍌 tocando direto na fruta certa — com dica visual depois de um erro —, ordenar estrelas do menor ao maior, escolher o igual e o diferente e reconhecer dentro e fora, tocando, arrastando ou usando o teclado). Sem placar, cronômetro ou som de erro: a tentativa que não combina volta com calma e pode ser repetida; os caminhos têm **Mostrar o caminho** e todas as atividades têm alternativa por teclado. A instrução de cada desafio traz um ícone e, quando o navegador tem vozes em português, um botão **Ouvir** com `SpeechSynthesis` em PT-BR (sem voz ou com som desligado, fica em silêncio). O progresso fica guardado no aparelho e aparece na home, no seletor e em cada atividade. Quando a criança quiser fazer tudo de novo, o botão **Recomeçar as brincadeiras** no seletor zera só o progresso dos desafios de pensar, com confirmação — desenhos, figuras coloridas e galeria continuam guardados.
- **Sons e voz opcional** — todos os efeitos são gerados na hora com a Web Audio API, sem arquivos de áudio. As cores do livro e os acertos das atividades tocam notas de uma escala pentatônica. A leitura da instrução, quando disponível, usa apenas o `SpeechSynthesis` do navegador, sem arquivos nem serviços externos.
- **Modo pais** — explicação do app, controle de som, instalar na tela inicial, aviso e ativação de atualização e um botão para apagar todos os dados locais, incluindo o cache offline e o service worker.
- **PWA offline de verdade** — depois da primeira visita, o app fica guardado no aparelho (shell, quatro aventuras, ícones e fontes locais) e continua abrindo e funcionando sem internet. O service worker é registrado só no build de produção. Na **v1.2.1** a atualização ficou previsível: o app procura versão nova ao abrir, ao voltar do segundo plano e ao recuperar a internet; quando ela fica pronta, aparece **“Nova versão pronta!”** na tela inicial, fora do painel dos pais, e a atualização é aplicada sozinha depois de alguns segundos sem toque na home. Se a criança estiver desenhando, colorindo ou tocando a tela, nada é interrompido: o botão **Atualizar agora** fica na home e no painel dos pais, e atualizar não reinstala o app nem apaga os desenhos. Se um pedaço do app não carregar, uma tela de emergência com o mascote aparece no lugar de uma tela em branco. Chegou na **v1.2** junto com o reset completo do painel dos pais.
- **Responsivo de verdade** — pensado para celular, tablet e desktop, com áreas seguras do iOS, controles com alvos de toque de pelo menos 44px e um layout próprio para o celular deitado.
- **Acessibilidade** — textos com pelo menos 12px, contraste AA nos pares principais, foco visível, navegação por teclado e rótulos que anunciam o estado (som e cor atual). As áreas seguras horizontais valem para retrato, paisagem, diálogos e galeria.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/home-mobile.jpg" alt="Tela inicial no celular" width="260" /></td>
    <td align="center"><img src="docs/screenshots/parents.jpg" alt="Painel para os pais" width="520" /></td>
  </tr>
  <tr>
    <td align="center"><sub>No celular</sub></td>
    <td align="center"><sub>Painel para os pais</sub></td>
  </tr>
</table>

## 🧠 Arquitetura

O app usa **standalone components**, **zoneless change detection** e **signals** de ponta a ponta. O estado fica em stores de feature, separado da apresentação: as stores não conhecem áudio, confete nem navegação.

```text
src/app/
├── core/                  # serviços e modelos sem dependência de feature
│   ├── audio/             # Web Audio + fala opcional (SpeechSynthesis)
│   ├── dialog/            # confirmação reutilizável
│   ├── feedback/          # confete + toasts
│   ├── models/            # cores, traço, obra, geometria
│   ├── offline/           # tela de emergência quando um chunk não carrega
│   ├── parents-panel/     # painel "Para os pais"
│   ├── pwa/               # instalação, atualização, online/offline
│   ├── state/             # preferências globais (som)
│   ├── storage/           # wrapper seguro de localStorage
│   └── utils/             # canvas, SVG, foco, download, id, erros de chunk
├── features/
│   ├── home/              # vitrine com as quatro aventuras
│   ├── draw/              # StudioStore + PaintCanvas + PaintDock
│   ├── color/             # rota lazy, ColoringStore, páginas SVG e renderer
│   ├── activities/        # ActivitiesStore, catálogo e tabuleiros de cognição
│   └── gallery/           # GalleryStore + lightbox
└── shared/                # ícones, mascote, paleta e botão de som
```

O build de produção também gera `ngsw-worker.js` e `ngsw.json` no destino. As fontes Baloo 2 e Nunito ficam em `public/fonts/` e a configuração de cache do service worker em `ngsw-config.json`.

### Decisões que valem destaque

- **Traços normalizados (0–1).** O desenho não quebra quando a tela muda de tamanho: o canvas só multiplica as coordenadas pelas dimensões atuais.
- **Tipos estritos de ponta a ponta.** O projeto compila com TypeScript em modo estrito e `strictTemplates`, então erros de template e contratos frouxos aparecem no build, não em produção.
- **Estado por feature.** `StudioStore` é provida pela página de desenho, `ColoringStore` é provida pela rota lazy `/color` (`color.routes.ts`, compartilhada entre o seletor e a figura aberta), `ActivitiesStore` é global para que home, seletor e desafios leiam o mesmo progresso, e `GalleryStore`/`SettingsStore` também são globais.
- **Bundle inicial leve.** O catálogo de 72 SVGs do colorir e o `ColoringStore` só carregam ao abrir `/color`, em um chunk lazy próprio. A home usa a contagem leve `COLORING_PAGE_COUNT` (derivada dos grupos e validada em teste contra o catálogo real), então o primeiro carregamento fica bem abaixo do orçamento de 500 kB.
- **Atividades declarativas e à prova de erro.** O catálogo `src/app/features/activities/data/activities.ts` descreve cada atividade e seus desafios; os tabuleiros (`MatchBoard`, `NumbersBoard`, `TraceBoard`, `SortBoard` e `SequenceBoard`) só sabem apresentar e interagir. O tracejo usa Pointer Events com captura de ponteiro, suavização Catmull-Rom e tolerância proporcional ao tamanho do tabuleiro, então funciona com dedo, mouse e toque acidental sem exigir precisão fina. Em **Classificar e guardar** e em **Sequências e noções**, o mesmo Pointer Events permite arrastar peças até os lugares certos, com toque e teclado como alternativas; soltar no lugar errado devolve a peça com uma animação suave, sem som de erro. O progresso (`activities:progress`) é sanitizado ao carregar e ignora ids desconhecidos.
- **SVG autoral + preenchimento imperativo.** Cada figura é um SVG empacotado com o app, com formas marcadas por `data-region` e um grupo temático no catálogo. A store guarda apenas `{ região: cor }`; o renderer aplica os `fill` no DOM.
- **Ateliê organizado por grupos.** O catálogo continua numa lista única e a store deriva os grupos com progresso (`catalogGroups`). Adicionar um grupo ou figura nova é só editar os dados, sem mexer nas rotas nem nos preenchimentos já salvos.
- **Limpeza animada sem perder o estado.** O botão **Limpar** do dock (e a lixeira do topo, com confirmação) aciona a mesma varredura. O canvas registra a limpeza na história antes de animar sobre uma cópia dos traços: desfazer continua funcionando, o rascunho salvo não corre atrás da animação e tocar, salvar ou desfazer ficam bloqueados enquanto ela roda. Com `prefers-reduced-motion`, a limpeza é instantânea.
- **Persistência tolerante a falhas.** Todo acesso ao `localStorage` passa por um serviço que ignora modo privado, cota cheia ou storage desabilitado. A galeria tenta salvar em JPEG e avisa quando o espaço acabou.
- **Hash routing.** `/#/color/peixe` funciona em qualquer hospedagem estática, inclusive no GitHub Pages, sem regras de rewrite.
- **Som sob gesto do usuário.** O `AudioContext` só nasce depois do primeiro toque, respeitando as políticas de autoplay dos navegadores.
- **Offline de verdade.** O `@angular/service-worker` pré-carrega o app shell, os chunks lazy, as fontes locais e os ícones. A navegação usa o cache primeiro (estratégia padrão `performance`), enquanto o worker procura uma versão nova em segundo plano; o app também checa ao abrir, ao voltar do segundo plano e ao recuperar a internet. Quando a versão nova fica pronta, a home mostra **“Nova versão pronta!”** e aplica a atualização sozinha depois de alguns segundos ociosa; em qualquer outra tela, ou se a tela inicial estiver recebendo toques, nada é interrompido e o botão **Atualizar agora** fica disponível na home e no painel dos pais. Ativar a atualização não reinstala o app nem apaga os dados locais. A tela `/offline` fica no bundle inicial (rota eager), e um `withNavigationErrorHandler` redireciona para ela quando um chunk lazy falha por falta de internet ou deploy antigo.
- **Fontes self-hosted.** Baloo 2 e Nunito são servidas pelo próprio app com `@font-face` e `font-display: swap`; nenhuma requisição ao Google Fonts é feita. As licenças OFL ficam junto dos arquivos em `public/fonts/`.

## 🚀 Rodando localmente

Requisitos: **Node.js 22+** e npm.

```bash
git clone https://github.com/brunormferreira/atelie-brayan.git
cd atelie-brayan
npm install
npm start
```

Abra <http://localhost:4200>. O servidor recarrega automaticamente ao editar os arquivos.

> Este projeto foi criado com npm 12, que bloqueia scripts de instalação por padrão. Se o `npm install` reclamar de `EALLOWSCRIPTS`, rode `npm install-scripts approve esbuild @parcel/watcher lmdb msgpackr-extract` e depois `npm rebuild esbuild`. O `package.json` já traz a lista `allowScripts` usada pelo projeto.

### Testes

```bash
npm test          # modo watch (Vitest)
npm run test:ci   # uma execução, útil em CI
```

Os 158 testes unitários cobrem as stores de desenho, colorir, atividades e galeria (incluindo casos de borda), o armazenamento seguro, as preferências, o serviço de diálogo, os utilitários de foco, o canvas e as regiões SVG do colorir, o catálogo de 72 figuras com a contagem leve da home, o catálogo de 6 atividades e 25 desafios, a geometria do tracejo, os cinco tabuleiros (`MatchBoard`, `NumbersBoard`, `TraceBoard`, `SortBoard` e `SequenceBoard`), o `SpeechService` (voz pt-BR, som desligado e fallback silencioso) e as páginas de atividades, o shell do app, a tela inicial (aviso de atualização, ativação automática ociosa e resumo do progresso), o `PwaService` (instalação, checagem automática de atualização, online/offline e limpeza do cache/service worker), a detecção de erros de chunk, a tela offline e o painel dos pais (incluindo o reset completo). O script que resolve a versão a partir da tag tem 11 testes próprios, rodados com `npm run test:scripts`.

### Testes de ponta a ponta

```bash
npx playwright install chromium webkit  # uma vez por máquina
npm run e2e                            # builda, serve o app e roda nos dois motores
```

Os fluxos E2E cobrem desenhar, desfazer/refazer, salvar, recarregar, recuperar o rascunho e apagar um quadro; colorir uma figura pelo toque e pelo teclado, guardar o progresso, salvar na galeria, completar com a mágica e desfazer; escolher o grupo **Dinossauros**, pintar um tiranossauro pelo toque e pelo teclado, recarregar, conferir o progresso no card e completar com a mágica; escolher o grupo **Fundo do mar**, pintar um polvo pelo toque e pelo teclado, recarregar, conferir o progresso no card e completar com a mágica; escolher o grupo **Unicórnios**, pintar um unicórnio pelo toque e pelo teclado, recarregar, conferir o progresso no card e completar com a mágica; escolher o grupo **Castelo**, pintar um castelo pelo toque e pelo teclado, recarregar, conferir o progresso no card e completar com a mágica; escolher o grupo **Fazenda**, pintar um celeiro pelo toque e pelo teclado, recarregar, conferir o progresso no card e completar com a mágica; escolher o grupo **Espaço**, pintar um astronauta pelo toque e pelo teclado, recarregar, conferir o progresso no card e completar com a mágica; e brincar de pensar, ligando pares com um erro tranquilo, ligando números de 1 a 5 pelo toque e pelo teclado para revelar o desenho, seguindo caminhos curvos com o dedo/mouse e usando o caminho guiado, contando e ligando grupos aos numerais, classificando por cor ao tocar e ao arrastar até o pote certo, descobrindo o que vem depois em 🍎 🍌 🍎 🍌 com toque direto e dica visual, ordenando estrelas pelo toque, teclado e arrasto e resolvendo igual/diferente e dentro/fora com erro calmo, recarregando para conferir o progresso guardado e usando **Recomeçar as brincadeiras** para zerar os desafios sem perder o restante. Também cobrem o PWA offline real: espera o service worker controlar a página e preencher o cache, corta a internet, recarrega, confere as fontes locais, desenha, salva, abre a galeria e completa um desafio de números sem internet. Outro teste publica uma segunda versão no servidor de teste e confirma que o app detecta ao voltar ao primeiro plano, mostra o aviso na tela inicial, ativa a atualização sozinho e preserva os dados locais, sem reinstalar. Outro bloqueia os chunks lazy para verificar a tela de emergência com o mascote e o botão **Tentar de novo**, e um último confirma que o reset do painel dos pais apaga os dados locais, desregistra o service worker e limpa o cache offline. Tudo roda no **Chromium** e no **WebKit** (motor do Safari), em viewport de celular — 13 fluxos em cada motor, 26 testes no total. O servidor E2E (`e2e/serve.mjs`) serve o build de produção, porque o service worker não é registrado em desenvolvimento. O CI instala os dois navegadores com as dependências do sistema antes de rodar.

> **Validação em aparelho real:** o WebKit automatizado não substitui um iPhone ou Android físico (área segura, instalação real e ciclo de vida do PWA variam). Antes de uma versão pública, vale conferir no aparelho: abrir o app, instalar na tela inicial, recarregar sem internet, navegar pelas quatro aventuras, desenhar e salvar offline, seguir um caminho com o dedo em tela sensível ao toque, experimentar **Sequências e noções** com toque, arrasto e teclado (incluindo o botão **Ouvir** quando houver voz em português), girar a tela, conferir uma atualização nova sem reinstalar (depois de um deploy, reabrir ou voltar ao app, ver o aviso na home, atualizar e confirmar que os desenhos e o progresso das atividades continuam) e usar **Apagar todos os dados do app** (com internet, o app deve recarregar limpo; sem internet, só volta quando a conexão retornar).

### Qualidade e integração contínua

```bash
npm run lint          # Angular ESLint, incluindo regras de acessibilidade dos templates
npm run format        # formata o projeto com Prettier
npm run format:check  # confere a formatação sem alterar arquivos
```

O workflow `.github/workflows/ci.yml` roda em todo `push` na `main`, em pull requests e por disparo manual, com permissão apenas de leitura (`contents: read`): instala com `npm ci`, valida o script de versão, a formatação, o lint, os testes unitários, os E2E no Chromium e no WebKit e o build para GitHub Pages. As actions são fixadas por commit SHA (com a versão em comentário) e o checkout não guarda credenciais (`persist-credentials: false`).

O Dependabot (`.github/dependabot.yml`) abre atualizações semanais para npm e GitHub Actions, agrupando Angular, Playwright e ferramentas de lint/teste em um único PR por família quando a mudança é minor/patch; mudanças major de Angular, Playwright, `angular-eslint`, TypeScript e GitHub Actions ficam para revisão manual. Todo PR precisa passar pelo check `CI`.

A branch `main` é protegida: mudanças entram por pull request com o check `CI` verde, sem force-push nem exclusão, e a proteção vale também para administradores.

### Agentes de revisão de PR (OpenCode)

A pasta `.opencode/` traz agentes e comandos do [OpenCode](https://opencode.ai) para revisar e corrigir pull requests:

- `.opencode/agents/pr-reviewer.md` — subagente somente leitura que revisa o PR e devolve achados por severidade com arquivo:linha. Não edita arquivos nem faz commit/push.
- `.opencode/agents/pr-fixer.md` — aplica as correções em worktree separado, roda os checks do CI e prepara o commit. O `git push` pede aprovação explícita; `git reset --hard` é bloqueado.
- `.opencode/commands/review-pr.md` e `.opencode/commands/fix-pr.md` — atalhos `/review-pr <numero>` e `/fix-pr <numero>`.
- `.opencode/skills/pr-review/SKILL.md` — checklist compartilhado com os critérios do projeto (acessibilidade, privacidade/offline, bundle, testes e CI).

Para acessar o GitHub, configure uma das opções na máquina: `opencode mcp add github --url https://api.githubcopilot.com/mcp/` (faça login em `/mcps`) ou instale o GitHub CLI (`gh`) com `gh auth login`. Os agentes tratam o conteúdo do PR como dado não confiável e nunca fazem push direto na `main`.

### Release por tag

A versão publicada e o commit implantado vêm da **tag Git**. O workflow `.github/workflows/deploy-pages.yml` roda a cada `push` de tag `v*` (e também por disparo manual em **Actions → Deploy to GitHub Pages → Run workflow**), executa os mesmos checks do CI e só então publica no GitHub Pages diretamente a partir do commit da tag. Push para `main` não publica nada por si só. O workflow usa permissões mínimas no topo (`contents: read`) e por job (`pages: write` no build para o `configure-pages`; só `pages: write` e `id-token: write` no deploy) e actions fixadas por SHA.

O ambiente `github-pages` precisa permitir implantações da tag; a regra de deployment branches and tags do repositório inclui `v*`. Sem essa regra, o GitHub rejeita o job de deploy com “Tag ... is not allowed to deploy to github-pages due to environment protection rules”.

O script `scripts/app-version.mjs` resolve a versão nesta ordem: variável `APP_VERSION` (opcional, útil para testes locais), tag do evento do GitHub Actions, tag exata no commit atual, tag `v*` mais recente alcançável e, por fim, `package.json` quando o repositório ainda não tem tags. O resultado é gravado em `src/app/core/app-version.generated.ts` (fora do Git) e lido por `APP_INFO.version`, então não é mais preciso editar `package.json` nem `app-info.ts` a cada release.

Para publicar uma versão nova, depois de aprovar as mudanças na `main`:

```bash
git tag -a v1.8.0 -m "v1.8.0"
git push origin v1.8.0
```

Tags `v*` que não seguem `vX.Y.Z` (como `v1.8`) fazem o build falhar com uma mensagem clara. Em builds locais sem tag, vale a tag mais recente ou a versão de `package.json` como reserva. Números de versão já publicados não devem ser reaproveitados nem ter a tag movida.

### Build de produção

```bash
npm run build
```

Os scripts do npm geram a versão automaticamente antes de `start`, `build`, `watch`, `test` e `lint` (`npm run version:generate` também pode ser chamado à mão). O resultado fica em `dist/paint-brayan/browser`, junto com `ngsw-worker.js` e `ngsw.json`. O service worker é registrado apenas nesse build de produção (`!isDevMode()`), para o `ng serve` não servir arquivos antigos do cache; para testar offline localmente, use `npm run e2e` ou sirva a pasta `dist/`.

Para gerar a versão pronta para GitHub Pages (caminhos relativos, inclusive no manifesto do service worker):

```bash
npm run build:pages
```

## 🛠️ Personalizando

- **Cores da paleta:** `src/app/core/models/paint-color.ts`
- **Figuras e grupos para colorir:** cadastre o grupo em `src/app/features/color/data/coloring-categories.ts`, a arte em `src/app/features/color/data/coloring-pages/<grupo>.ts` (um SVG com formas `data-region` e `fill="#ffffff"`) e registre a lista em `PAGES_BY_CATEGORY` (`data/coloring-pages/index.ts`), que extrai `regionIds` e `regionCount` automaticamente. O modelo fica em `coloring-page.model.ts`.
- **Atividades de cognição:** `src/app/features/activities/data/activities.ts` — adicione atividade e desafios no catálogo declarativo; a store e o seletor derivam progresso e próximo desafio automaticamente.
- **Carimbos e tamanhos:** `src/app/features/draw/models/drawing.ts`
- **Sons:** `src/app/core/audio/audio.service.ts`
- **Nome, versão e links do painel dos pais:** `src/app/core/app-info.ts` (`repositoryUrl` já aponta para este repositório; preencha `portfolioUrl` se quiser). A versão não é editada à mão: vem da tag `vX.Y.Z` resolvida por `scripts/app-version.mjs`.
- **Cores e componentes globais:** `src/styles.scss`
- **Fontes self-hosted:** `public/fonts/fonts.css` (arquivos `.woff2` e licenças OFL em `public/fonts/`)
- **Cache offline do PWA:** `ngsw-config.json` (grupos `app` e `assets`)

## 🔒 Privacidade

- Sem login, anúncios, analytics ou backend. O analytics do Angular CLI também não está habilitado em `angular.json`.
- Desenhos, progresso (inclusive o das atividades) e preferências ficam no `localStorage` do navegador, com o prefixo `pinta-brayan:v1:`. A fala opcional das instruções não é gravada nem enviada a lugar nenhum.
- O botão "Apagar todos os dados do app" no painel dos pais limpa esse `localStorage`, desregistra o service worker e apaga o Cache Storage do app antes de recarregar. Como o cache offline também é removido, sem internet o app só volta a abrir quando a conexão retornar. Limpar os dados do site pelo navegador continua tendo o mesmo efeito.
- Nenhuma requisição a serviços de terceiros: as fontes Baloo 2 e Nunito são servidas pelo próprio app (licenças OFL em `public/fonts/`) e ficam em cache para funcionar sem internet. O service worker guarda apenas os arquivos do próprio app no Cache Storage do navegador.

## 🗺️ Roadmap

O plano de evolução (novas figuras, adesivos, proteções para os pais, histórias e mais) está em [`docs/ROADMAP.md`](docs/ROADMAP.md).

## 💛 Créditos

Feito com carinho para o **Brayan**. Ilustrações em SVG desenhadas à mão para este projeto, tipografia [Baloo 2](https://fonts.google.com/specimen/Baloo+2) + [Nunito](https://fonts.google.com/specimen/Nunito) self-hosted (licenças OFL em `public/fonts/`) e todo o som sintetizado no navegador.
