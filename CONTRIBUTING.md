# Contribuindo com o Pinta, Brayan!

Obrigado pelo interesse! O projeto prioriza diversão para a criança, tranquilidade para os pais e qualidade de portfólio.

## Ambiente

Requisitos: **Node.js 22+** e **npm 12**.

```bash
npm install
npx playwright install chromium webkit
npm start
```

Se o `npm install` reclamar de `EALLOWSCRIPTS`, veja a observação no [README](README.md#-rodando-localmente).

## Fluxo de trabalho

1. Crie uma branch a partir da `main`.
2. Faça mudanças pequenas e focadas, sem misturar assuntos diferentes no mesmo PR.
3. Rode os checks abaixo antes de abrir o pull request.
4. Abra o PR descrevendo o que mudou, como testar e qualquer risco ou pendência.
5. Aguarde o check `CI` verde. A `main` é protegida e recebe mudanças por PR com squash merge.

Não faça push direto na `main`, force-push nem reescreva tags publicadas. Para mudanças visuais, valide também em celular físico quando possível.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org/pt-br/) em inglês, com assunto curto no imperativo e minúsculo:

```text
feat(color): add farm coloring group
fix(gallery): report quota failure
docs: update README
```

Tipos comuns: `feat`, `fix`, `docs`, `refactor`, `test`, `ci`, `chore`, `style` e `perf`.

## Checks obrigatórios

```bash
npm run format:check
npm run lint
npm run test:scripts
npm run test:ci
npm run build
npm run e2e
```

- `npm run e2e` builda e serve o app na porta 4300; rode com Chromium e WebKit instalados.
- Mudanças de estado devem ter teste unitário; fluxos de tela devem ter cobertura E2E nos dois motores.
- Rode `npm run format` antes do commit se o Prettier reclamar.

## Regras do projeto

- **Privacidade:** sem backend, login, anúncios, analytics ou recursos externos. As obras da galeria ficam no IndexedDB do aparelho e os demais dados no `localStorage` com o prefixo `pinta-brayan:v1:`. O reset do painel dos pais apaga os dois.
- **Acessibilidade:** textos com pelo menos 12px, contraste AA, alvos de toque com pelo menos 44×44 CSS px, áreas seguras, foco visível, navegação por teclado e respeito a `prefers-reduced-motion`.
- **Colorir:** cada figura é um SVG inline com regiões `data-region` únicas e `fill="#ffffff"`; detalhes decorativos ficam em `pointer-events="none"` e cada figura tem de 13 a 15 regiões grandes.
- **Atividades:** sem placar, cronômetro ou som de erro; peças grandes, toque/arraste quando fizer sentido, alternativa por teclado e status `aria-live`.
- **Arquitetura:** Angular standalone, zoneless, signals, TypeScript estrito com `strictTemplates` e rotas lazy. O estado fica em stores de feature, sem conhecer áudio, confete ou navegação.
- **Conteúdo e idioma:** a interface é em português do Brasil; mantenha o tom acolhedor e evite textos longos para a criança.

## Documentação é parte da entrega

Toda mudança que entra na `main` deve atualizar a documentação no mesmo pull request, quando aplicável:

- **README:** comandos, arquitetura, fluxos de entrega e funcionalidades visíveis.
- **CHANGELOG:** mudanças de comportamento ou de API, registradas na versão correspondente.
- **Roadmap:** ciclos concluídos, pendências e próximos passos.
- **Testes e CI:** contagens, comandos e cobertura devem continuar contando a verdade.

Não deixe a atualização para depois: o CI não valida o conteúdo dos documentos, então isso faz parte da revisão do PR.

## Releases

Releases são publicadas por tag anotada `vX.Y.Z` na `main`, depois dos checks verdes e do merge aprovado. A tag dispara o workflow de deploy no GitHub Pages e a versão é resolvida automaticamente por `scripts/app-version.mjs`. Versões já publicadas não devem ser reaproveitadas nem ter a tag movida.
