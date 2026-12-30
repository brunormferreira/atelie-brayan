# Changelog — Pinta, Brayan!

Todas as mudanças relevantes do projeto são registradas aqui. O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e o versionamento segue o [SemVer](https://semver.org/lang/pt-BR/).

## [1.9.0] — em preparação

### Adicionado

- Galeria persistida em IndexedDB, sem limite fixo de 12 obras e com descarte progressivo das mais antigas quando a cota do navegador enche.
- Migração automática das obras existentes no `localStorage` para o IndexedDB, com validação dos registros e remoção da chave antiga só depois de concluir.
- Fallback seguro para o `localStorage` quando o IndexedDB não está disponível.

### Alterado

- Salvar e apagar obras na galeria agora é assíncrono, com estado de carregamento acessível na galeria e mensagem calma quando uma exclusão falha.
- O reset do painel dos pais também apaga o banco IndexedDB da galeria.
- Cobertura ampliada para 167 testes unitários e 28 E2E nos dois motores.

### Documentação

- README, guia de contribuição e roadmap atualizados com a persistência em IndexedDB, privacidade e contagens de testes.

## [1.8.1] — 2026-12-29

### Adicionado

- Gradiente pastel no fundo das figuras coloridas, derivado da cor de destaque de cada página.

### Alterado

- Contorno principal das 72 figuras reforçado de `5` para `6.5`.
- Regiões pequenas de toque ampliadas em cinco grupos: caule, tronco, mastro, suporte, macieira-tronco, cinto, escapamento e faixas.
- Sóis dos veículos reposicionados para não sobrepor o desenho.

### Corrigido

- Configuração do Dependabot: removida a label inexistente e bloqueados upgrades automáticos de major para TypeScript e GitHub Actions.

## [1.8.0] — 2026-12-29

### Adicionado

- Grupo **Fazenda** com 8 figuras e 15 regiões cada: celeiro, vaca, porco, galinha, cavalo, ovelha, pato e espantalho.
- Grupo **Espaço** com 8 figuras e 15 regiões cada: astronauta, planeta, disco voador, cometa, satélite, alienígena, robô espacial e constelação.
- Workflow de CI em `push` na `main`, pull requests e disparo manual, com permissões mínimas, actions fixadas por SHA e check `CI` obrigatório.
- Dependabot semanal para npm e GitHub Actions, com grupos de atualização.
- Proteção da `main`: PR obrigatório, check `CI` verde, sem force-push nem exclusão.

### Documentação

- Catálogo com 72 figuras em 9 grupos, entregas por tag e configuração de CI documentados no README e no roadmap.
- Cobertura ampliada para 158 testes unitários, 11 testes de script e 26 E2E nos dois motores.

## [1.7.0] — 2026-12-28

### Adicionado

- Sexta atividade, **Sequências e noções**, com 4 desafios: padrão de frutas, ordem do menor ao maior, igual/diferente e dentro/fora.
- Botão **Ouvir** nas instruções com `SpeechSynthesis` em PT-BR e fallback silencioso.

### Alterado

- Rota `/color` lazy com os SVGs em chunk próprio e home usando a contagem leve de figuras.
- Novo tabuleiro de sequências com toque, arrasto, teclado, status `aria-live` e erro calmo.

### Documentação

- 6 atividades, 25 desafios, 156 testes unitários, 11 testes de script e 22 E2E documentados.

## [1.6.2] — 2026-12-28

### Corrigido

- Deploy no GitHub Pages simplificado para rodar diretamente no `push` de tags `v*`, mantendo `workflow_dispatch`.

## [1.6.1] — 2026-12-28

### Corrigido

- Disparo do deploy por tag a partir da `main` para respeitar a regra do ambiente `github-pages`.

## [1.6.0] — 2026-12-28

### Adicionado

- Grupo **Castelo** com 8 figuras.
- Quinta atividade, **Classificar e guardar**, com toque, arrasto e teclado.
- Deploy no GitHub Pages a partir de tags `v*`, com versão gerada por `scripts/app-version.mjs` e checks obrigatórios antes de publicar.

### Documentação

- Validação manual em iPhone e Android físicos registrada no roadmap.

## [1.5.0] — 2026-12-27

### Adicionado

- Grupo **Unicórnios** com 8 figuras.

### Alterado

- Catálogo de colorir separado por grupo, facilitando a adição de novas figuras.

## [1.4.0] — 2026-12-27

### Adicionado

- Grupo **Dinossauros** com 8 figuras.
- Grupo **Fundo do mar** com 8 figuras.

### Alterado

- Seletor de colorir com grupos em linhas, adaptado para celular e desktop.

## [1.3.0] — 2026-12-26

### Adicionado

- Primeira versão de **Brincar de pensar** com as atividades **Quem combina?**, **Ligue os números**, **Siga a linha** e **Conte e ligue**.
- Progresso local das atividades e botão **Recomeçar as brincadeiras**, sem afetar desenhos e figuras.
- **Siga a linha** com seis caminhos progressivos e botão **Mostrar o caminho**.

### Corrigido

- Feedback calmo sem placar, cronômetro ou som de erro, com alternativas por teclado.

## [1.2.1] — 2026-12-26

### Adicionado

- Aviso de **nova versão pronta** na home e ativação automática da atualização quando o app está ocioso.

### Corrigido

- Verificação de atualização ao abrir o app, ao voltar do segundo plano e ao recuperar a internet, preservando os dados locais.

## [1.2.0] — 2026-12-25

### Adicionado

- Primeira versão pública com tag: quadro livre, livro de colorir em SVG, galeria local, sons sintetizados, painel dos pais e grupos temáticos iniciais.
- PWA offline com service worker de produção, fontes Baloo 2 e Nunito self-hosted e tela de emergência para falhas de chunk.
- Reset completo pelo painel dos pais, apagando dados locais, service worker e cache offline.
- Testes E2E no Chromium e no WebKit e ajustes de acessibilidade: contraste AA, textos ≥12px, alvos ≥44px, áreas seguras e foco visível.

### Corrigido

- Galeria informa quando o espaço acabou, quantas obras antigas foram removidas e outros erros de salvamento.
- Limpeza animada do quadro resolve corretamente ao destruir o canvas e continua desfazível.
