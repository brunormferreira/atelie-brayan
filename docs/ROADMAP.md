# 🗺️ Roadmap — Pinta, Brayan!

O plano prioriza **diversão para a criança**, **tranquilidade para os pais** e **qualidade de portfólio** (arquitetura, testes e acessibilidade). Cada ciclo fecha com os checks completos e uma tag nova, que dispara o deploy.

## ✅ Já no ar

- **Base (v1.0):** quadro livre com pincel, arco-íris, carimbos, borracha e desfazer; livro de colorir em SVG; galeria local; sons sintetizados; painel dos pais; PWA instalável e deploy no GitHub Pages.
- **Colorir em grupos (v1.1 em diante):** 9 grupos de 8 figuras (72 no total): Clássicos, Veículos, Super-heróis, Dinossauros, Fundo do mar, Unicórnios, Castelo, Fazenda e Espaço. Seletor em cartões, progresso por figura/grupo, dados separados por grupo e regiões grandes (13–15 por figura; 15 em todas as figuras de Fazenda e Espaço) com decorativos fora das áreas pintáveis.
- **Experiência e acessibilidade:** limpeza animada com desfazer, `strict`/`strictTemplates`, contraste AA, textos ≥12px, alvos ≥44px, safe areas, foco visível, `prefers-reduced-motion` e alternativas por teclado.
- **PWA offline (v1.2/v1.2.1):** service worker de produção, fontes self-hosted, tela de emergência quando um chunk falha, aviso de atualização com ativação automática ociosa e reset completo pelo painel dos pais.
- **Brincar de pensar (MVP):** rota lazy `/atividades`, store global sanitizada, feedback calmo sem placar ou som de erro, **Mostrar o caminho** e botão **Recomeçar as brincadeiras**. Atividades: **Quem combina?**, **Ligue os números**, **Siga a linha**, **Conte e ligue** e **Classificar e guardar**.
- **Release por tag (v1.6.0–v1.6.2):** deploy direto no `push` de tags `v*` (e `workflow_dispatch`), build e deploy na ref da tag, versão resolvida por `scripts/app-version.mjs` e checks obrigatórios antes de publicar. Validação manual em iPhone e Android físicos feita na v1.6.0; regressões viram bugs pontuais.
- **Ciclo 1 — v1.7.0:** sexta atividade **Sequências e noções** com 4 desafios (padrão de frutas 🍎 🍌 🍎 🍌 com toque direto, duas opções e dica visual, ordem do menor ao maior, igual/diferente e dentro/fora), tabuleiro próprio com toque/arraste/teclado, status `aria-live` e erro calmo; instrução com ícone e botão **Ouvir** via `SpeechSynthesis` em PT-BR com fallback silencioso; rota `/color` lazy com os SVGs em chunk próprio, home com contagem leve e build inicial em ~326 kB (sem avisos de orçamento); **6 atividades e 25 desafios**, 156 testes unitários, 11 testes de script e 22 E2E nos dois motores. Tag `v1.7.0` publicada após aprovação.

## 🚀 Próximos ciclos

### Ciclo 2 — v1.8.0: Fazenda e Espaço no colorir + entrega segura

**Objetivo:** ampliar o catálogo de colorir com custo baixo, aproveitando os grupos modulares, e proteger a entrega contínua.

- [x] Grupo **Fazenda** com 8 figuras × 15 regiões (celeiro, vaca, porco, galinha, cavalo, ovelha, pato e espantalho)
- [x] Grupo **Espaço** com 8 figuras × 15 regiões (astronauta, planeta, disco voador, cometa, satélite, alienígena, robô espacial e constelação)
- [x] Revisão visual e de acessibilidade das figuras (regiões grandes, decorativos fora das regiões, contraste AA)
- [x] E2E dos grupos novos, README/ROADMAP e testes atualizados (158 testes unitários, 26 E2E nos dois motores)
- [x] CI em `push` na `main` e pull requests, com permissões mínimas, actions fixadas por SHA e deploy por tag com os mesmos checks
- [x] Dependabot semanal para npm e GitHub Actions, com grupos de Angular, Playwright e ferramentas
- [x] Proteção da `main` exigindo pull request e o check `CI`, sem force-push nem exclusão
- [ ] +4 desafios nos tipos existentes (total 29) e revisão dos rótulos em português

**Pronto quando:** 9 grupos, 72 figuras, 6 atividades e 29 desafios, com E2E nos dois motores e tag `v1.8.0` publicada. Os grupos, o CI, o Dependabot e a proteção da `main` saem na v1.8.0; os +4 desafios ficam para a próxima entrega.

### Ciclo 3 — v1.9.0: Adesivos criativos

**Objetivo:** dar agência criativa sem exigir coordenação motora fina.

- [ ] Camada de adesivos sobre a figura colorida: tocar/arrastar para posicionar, com adesivos autorais em SVG (olhos, chapéus, estrelas e balões)
- [ ] Desfazer/refazer compartilhado com os preenchimentos e persistência por figura
- [ ] Exportação e galeria incluindo os adesivos, com teclado e `prefers-reduced-motion`
- [ ] Testes unitários e E2E de adicionar, mover, desfazer e salvar

**Pronto quando:** adesivos funcionando offline, acessíveis e com tag `v1.9.0` publicada.

## 📋 Backlog priorizado

1. **Pais e dados:** exportar/importar todas as obras em JSON, indicador de espaço usado, migração versionada dos dados locais e "modo pais" com toque longo.
2. **Galeria:** migrar de `localStorage` para IndexedDB com miniaturas, removendo o limite de 12 obras e o peso do JPEG.
3. **Colorir:** figuras sazonais (Natal, Páscoa, festa junina), selo de "novidade" no seletor e revisão do orçamento de estilos.
4. **Histórias e voz:** histórias curtas para colorir com narração em português via `SpeechSynthesis`, reutilizando o serviço de fala.
5. **Ideias de médio/longo prazo:** desenho multitoque, imprimir a obra em A4, fundos/texturas, temas sazonais na home, coleção discreta de conquistas, sincronização opcional por arquivo, modo local para dois jogadores, PT/EN/ES e figuras em formato aberto de SVG.
6. **Ferramentas:** script `npm run icons` para regenerar os ícones PNG do manifest a partir do `favicon.svg`.

## 🧹 Dívidas técnicas conhecidas

- A galeria usa JPEG em `localStorage` e tem limite de 12 obras; IndexedDB resolve o crescimento.
- Os ícones PNG do manifest são gerados manualmente a partir de `favicon.svg`.
- O orçamento de estilos por componente precisou subir para as telas ricas; revisar se algum SCSS pode virar utilitário global.
- O `ColoringArt` aplica `fill` de forma imperativa por design; se a complexidade crescer, avaliar um renderer com `@for`.
- O service worker só roda no build de produção; para testar offline localmente use `npm run e2e` ou sirva `dist/`.
- A validação em iOS Safari e Android Chrome físicos é manual (feita na v1.6.0); novos ciclos devem repetir o roteiro antes da tag.

## 📌 Critérios de "pronto" para cada entrega

1. Funciona no celular em retrato e paisagem, com toque, arraste quando fizer sentido, teclado e mouse.
2. Não quebra com som desligado, storage cheio, modo privado ou ausência de voz no navegador.
3. Mantém a privacidade: sem backend, login, anúncios, analytics ou recursos externos.
4. Tem teste automatizado para a regra de estado e fluxo E2E dos dois motores.
5. Passa em `npm run format:check`, `npm run lint`, `npm run test:scripts`, `npm run test:ci`, `npm run build` (sem avisos) e `npm run e2e`.
6. O README e este roadmap continuam contando a verdade.
