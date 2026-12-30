# 🎨 Pinta, Brayan!

> Um ateliê digital para pequenos artistas: quadro livre, livro de colorir, brincadeiras para pensar, sons fofos e uma galeria para guardar as obras.

Feito com **Angular 22**, **signals** e muito carinho para o Brayan, de 3 anos. A interface foi desenhada para dedinhos curiosos: botões grandes, pouca leitura, cores alegres e nenhuma forma de errar.

![Pinta, Brayan! — tela inicial](docs/screenshots/home.jpg)

## ✨ O que tem dentro

| Quadro livre                               | Grupos e figuras                                 | Uma figura pronta                              |
| ------------------------------------------ | ------------------------------------------------ | ---------------------------------------------- |
| ![Quadro livre](docs/screenshots/draw.jpg) | ![Grupos e figuras](docs/screenshots/picker.jpg) | ![Trator colorido](docs/screenshots/color.jpg) |

- **Quadro livre** — pincel, arco-íris, 10 carimbos, borracha e três tamanhos de traço. O desenho é salvo sozinho, com desfazer/refazer e até 240 traços. **Limpar** anima uma varredura arco-íris que continua desfazível; a lixeira do topo pergunta antes.
- **Livro de colorir** — 72 figuras autorais em SVG, em nove grupos de 8: **Clássicos**, **Veículos**, **Super-heróis**, **Dinossauros**, **Fundo do mar**, **Unicórnios**, **Castelo**, **Fazenda** e **Espaço**. Cada figura tem 13 a 15 partes grandes pintáveis, com progresso por figura e por grupo, borracha, desfazer e o botão mágico que pinta tudo.
- **Brincar de pensar** — seis atividades e 25 desafios inspirados em Montessori: **Quem combina?**, **Ligue os números**, **Siga a linha**, **Conte e ligue**, **Classificar e guardar** e **Sequências e noções**. Sem placar, cronômetro ou som de erro; a tentativa que não combina volta com calma. Tem alternativa por teclado e botão **Ouvir** em PT-BR quando o aparelho tem voz disponível.
- **Galeria** — guarda suas obras em JPEG no IndexedDB do próprio aparelho, sem o limite de 12, com visualização em tela cheia, download e exclusão com confirmação. Obras antigas do `localStorage` são migradas sozinhas.
- **Modo pais e offline** — o painel dos pais explica o app, controla o som, oferece instalação e atualização e permite apagar todos os dados locais. O PWA funciona sem internet, avisa quando há versão nova e aplica a atualização sozinho quando ninguém está mexendo na tela.
- **Acessibilidade** — textos com pelo menos 12px, contraste AA, alvos de toque de pelo menos 44px, áreas seguras do iOS, foco visível, `prefers-reduced-motion` e navegação por teclado.
- **Sons e voz** — efeitos gerados na hora com Web Audio API, sem arquivos de áudio. A leitura das instruções usa apenas o `SpeechSynthesis` do navegador.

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

## 🧠 Arquitetura em resumo

O app usa **standalone components**, **zoneless change detection**, **signals** e TypeScript estrito com `strictTemplates`. O estado fica em stores de feature, sem conhecer áudio, confete ou navegação.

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
│   ├── storage/           # wrapper de localStorage + IndexedDB da galeria
│   └── utils/             # canvas, SVG, foco, download, id, erros de chunk
├── features/
│   ├── home/              # vitrine com as quatro aventuras
│   ├── draw/              # StudioStore + PaintCanvas + PaintDock
│   ├── color/             # rota lazy, ColoringStore, páginas SVG e renderer
│   ├── activities/        # ActivitiesStore, catálogo e tabuleiros de cognição
│   └── gallery/           # GalleryStore + lightbox
└── shared/                # ícones, mascote, paleta e botão de som
```

- **Rotas lazy e bundle inicial leve:** o catálogo de colorir e o `ColoringStore` só carregam em `/color`; as atividades também são lazy. A home usa a contagem leve `COLORING_PAGE_COUNT` e o primeiro carregamento fica bem abaixo do orçamento de 500 kB.
- **Colorir orientado a dados:** cada figura SVG usa `data-region` e `fill="#ffffff"`; a store guarda só `{ região: cor }`. Adicionar figura ou grupo é editar os dados, sem mexer nas rotas nem nos preenchimentos salvos.
- **Persistência local tolerante a falhas:** a galeria fica no IndexedDB do aparelho, sem limite fixo de 12 obras; obras antigas do `localStorage` são migradas automaticamente. Progresso, rascunho e preferências usam o `localStorage` com o prefixo `pinta-brayan:v1:`, e o `localStorage` volta a ser o fallback da galeria se o IndexedDB não estiver disponível. Modo privado, cota cheia ou storage desabilitado nunca quebram o app.
- **Hash routing e recursos locais:** `/#/color/peixe` funciona no GitHub Pages sem rewrite. Fontes Baloo 2 e Nunito são self-hosted e os sons são sintetizados no navegador.
- **PWA previsível:** o service worker roda só no build de produção, guarda o shell, os chunks lazy, as fontes e os ícones. Uma rota `/offline` com o mascote aparece se um chunk falhar. Ativar atualização preserva desenhos e progresso.
- **Atividades declarativas:** o catálogo descreve atividade e desafios; os tabuleiros só apresentam e interagem. O tracejo usa Pointer Events com captura de ponteiro e tolerância proporcional ao tabuleiro.

## 🚀 Rodando localmente

Requisitos: **Node.js 22+** e npm.

```bash
git clone https://github.com/brunormferreira/atelie-brayan.git
cd atelie-brayan
npm install
npm start
```

Abra <http://localhost:4200>. O servidor recarrega automaticamente ao editar.

> O projeto usa npm 12, que bloqueia scripts de instalação por padrão. Se o `npm install` reclamar de `EALLOWSCRIPTS`, rode `npm install-scripts approve esbuild @parcel/watcher lmdb msgpackr-extract` e depois `npm rebuild esbuild`. O `package.json` já traz a lista `allowScripts` usada pelo projeto.

## 🧪 Testes e qualidade

| Comando                | O que cobre                                                                                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm test`             | Vitest em modo watch.                                                                                                                                                          |
| `npm run test:ci`      | 167 testes unitários: stores, IndexedDB e localStorage, serviços, catálogo de 72 figuras, 6 atividades e 25 desafios, tabuleiros, PWA e painel dos pais.                       |
| `npm run test:scripts` | 11 testes do script que resolve a versão pelas tags.                                                                                                                           |
| `npm run e2e`          | 28 testes Playwright (14 fluxos × Chromium e WebKit): desenhar, migrar a galeria, colorir por grupos, brincar de pensar, PWA offline, atualização, tela de emergência e reset. |
| `npm run lint`         | Angular ESLint, incluindo acessibilidade nos templates.                                                                                                                        |
| `npm run format:check` | Confere a formatação com Prettier.                                                                                                                                             |

Os testes E2E usam o build de produção servido por `e2e/serve.mjs`, porque o service worker só é registrado fora do modo de desenvolvimento.

> **Validação em aparelho real:** o WebKit automatizado não substitui um iPhone ou Android físico. Antes de uma versão pública, vale conferir no aparelho: abrir e instalar na tela inicial, recarregar sem internet, desenhar e salvar offline, testar atividades com toque e teclado, girar a tela, receber uma atualização sem reinstalar e usar **Apagar todos os dados do app**.

## 🔁 Integração contínua e releases

- **CI** (`.github/workflows/ci.yml`): roda em `push` na `main`, pull requests e disparo manual, com permissão só de leitura. Instala com `npm ci` e roda testes de script, formatação, lint, testes unitários, E2E nos dois motores e build para GitHub Pages. As actions são fixadas por SHA e o checkout não guarda credenciais.
- **Proteção da `main`:** mudanças entram por pull request com o check `CI` verde, sem force-push nem exclusão; a regra vale também para administradores.
- **Dependabot:** atualizações semanais para npm e GitHub Actions, agrupadas por família em minor/patch. Mudanças major ficam para revisão manual.
- **Deploy** (`.github/workflows/deploy-pages.yml`): publica no GitHub Pages a cada `push` de tag `v*` (ou por disparo manual em **Actions → Deploy to GitHub Pages**), rodando os mesmos checks antes do deploy. Push na `main` não publica sozinho.

A versão vem da **tag Git** pelo `scripts/app-version.mjs` (`APP_VERSION` → tag do evento → tag exata → tag mais recente alcançável → `package.json`), gravada em `src/app/core/app-version.generated.ts` fora do Git. Não é preciso editar versão nem `app-info.ts` a cada release. Tags fora do padrão `vX.Y.Z` falham com mensagem clara, e tags publicadas não devem ser movidas.

Para publicar uma versão nova, depois das mudanças aprovadas na `main`:

```bash
git tag -a v1.9.0 -m "v1.9.0"
git push origin v1.9.0
```

O ambiente `github-pages` precisa permitir implantações de tags `v*` na regra de deployment branches and tags do repositório.

### Build de produção

```bash
npm run build        # dist/paint-brayan/browser
npm run build:pages  # caminhos relativos para GitHub Pages
```

A versão é gerada automaticamente antes de `start`, `build`, `watch`, `test` e `lint`. Para testar offline localmente, use `npm run e2e` ou sirva o build de produção.

## 🔒 Privacidade

- Sem login, anúncios, analytics, backend ou recursos externos. O analytics do Angular CLI não está habilitado.
- As obras da galeria ficam no IndexedDB do navegador; progresso, rascunho e preferências ficam no `localStorage`. A fala opcional não é gravada nem enviada.
- **Apagar todos os dados do app** limpa o `localStorage`, apaga o banco IndexedDB da galeria, desregistra o service worker e apaga o Cache Storage antes de recarregar. Sem internet, o app só volta a abrir quando a conexão retornar.

## 🛠️ Personalizando

- **Cores da paleta:** `src/app/core/models/paint-color.ts`
- **Figuras e grupos para colorir:** cadastre o grupo em `src/app/features/color/data/coloring-categories.ts`, a arte em `src/app/features/color/data/coloring-pages/<grupo>.ts` e registre em `PAGES_BY_CATEGORY` (`data/coloring-pages/index.ts`); `regionIds` e `regionCount` são extraídos automaticamente.
- **Atividades:** `src/app/features/activities/data/activities.ts` — adicione atividade e desafios no catálogo declarativo; store e seletor derivam progresso e próximo desafio.
- **Carimbos e tamanhos:** `src/app/features/draw/models/drawing.ts`
- **Sons:** `src/app/core/audio/audio.service.ts`
- **Nome, links e versão:** `src/app/core/app-info.ts` (a versão vem da tag).
- **Cores e componentes globais:** `src/styles.scss`
- **Fontes self-hosted:** `public/fonts/fonts.css`
- **Cache offline do PWA:** `ngsw-config.json`

## 🗺️ Roadmap, contribuição e licença

O plano de evolução está em [`docs/ROADMAP.md`](docs/ROADMAP.md), as mudanças por versão em [`CHANGELOG.md`](CHANGELOG.md) e o guia para contribuir em [`CONTRIBUTING.md`](CONTRIBUTING.md).

O código e as ilustrações autorais deste repositório estão sob a licença [MIT](LICENSE). As fontes Baloo 2 e Nunito seguem a SIL Open Font License (arquivos em `public/fonts/`).

Feito com carinho para o **Brayan**. Ilustrações em SVG desenhadas à mão para este projeto, tipografia [Baloo 2](https://fonts.google.com/specimen/Baloo+2) + [Nunito](https://fonts.google.com/specimen/Nunito) self-hosted e todo o som sintetizado no navegador.
