# RondonITA

Site do **RondonITA**: iteanos de Rondônia abrindo caminho pra próxima geração.
Uma página só, mobile first, com o objetivo de levar o estudante para a lista de interesse.

- Site: https://pablocarvalho0.github.io/rondonita/
- Briefing: Google Drive, pasta "planejamento", `RondonITA-contexto-site.md`
  (cópia de referência em [`docs/briefing.md`](docs/briefing.md))
- Regras do projeto: [`CLAUDE.md`](CLAUDE.md)

> O RondonITA é uma iniciativa dos seus organizadores. Não é uma realização do ITA nem tem
> chancela institucional do ITA.

## Como rodar

Precisa de Node 22 (veja `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
```

| Script               | O que faz                                                   |
| -------------------- | ----------------------------------------------------------- |
| `npm run dev`        | servidor local com recarga instantânea                      |
| `npm run build`      | gera o site estático em `dist/`                             |
| `npm run preview`    | serve o `dist/` localmente                                  |
| `npm run lint`       | ESLint (inclui regras de acessibilidade)                    |
| `npm run format`     | Prettier (formata tudo); `format:check` só confere          |
| `npm run check`      | `astro check` + `tsc` (tipos e o schema do `site.json`)     |
| `npm run og`         | regera `public/og.png` (precisa do Playwright com Chromium) |
| `npm run lighthouse` | Lighthouse CI no `dist/` (rode `npm run build` antes)       |

## Como editar o conteúdo (`src/data/site.json`)

Todo texto, link e número do site fica em `src/data/site.json`. O arquivo é validado por
`src/data/schema.ts` (zod): se algo estiver no formato errado, o build falha e diz o campo.

Casos comuns:

- **Edital publicado**: preencha `edital.url` com o link do PDF. O botão "Baixar o edital"
  aparece sozinho; com `null`, o site mostra "Edital em breve".
- **Inscrição aberta**: preencha `links.inscricao`. Aparece o botão "Fazer a inscrição oficial".
- **Data da prova**: só depois do edital oficial, em `prova.data`.
- **Fotos dos cofundadores**: coloque a foto (autorizada) em `public/fotos/` e preencha
  `fundadores[].foto` com `"fotos/nome.jpg"`. Sem foto, aparecem as iniciais.
- **Logos das escolas**: só com permissão da escola. Arquivo em `public/fotos/` (ou outra pasta
  em `public/`) e `bolsas.escolas[].logo`.
- **Reels**: adicione em `historias.reels` objetos `{ "url": "https://www.instagram.com/reel/ID/",
"titulo": "..." }`, só com autorização de quem aparece. O vídeo só carrega quando a pessoa toca.
- **Perguntas frequentes**: lista `faq`, tiradas do edital.

Nunca coloque no repositório respostas do Tally, dados de alunos, a minuta do edital ou o link
de convite da comunidade do WhatsApp: o repositório é público.

Cores, fontes e raios ficam em `src/styles/theme.css` (cores da bandeira de Rondônia).

## Como publicar

1. Crie uma branch, faça a mudança e abra um PR para a `main`.
2. O workflow **CI** roda lint, formatação, tipos, build e Lighthouse (meta ≥ 95 no mobile) e
   comenta as notas no PR.
3. O workflow **Deploy GitHub Pages** publica um preview em
   `https://pablocarvalho0.github.io/rondonita/pr-preview/pr-N/` e comenta o link no PR.
   O preview é apagado quando o PR fecha.
4. Com o CI verde, faça o merge (squash ou rebase). O push na `main` publica o site.

A `main` é protegida (sem push direto). A configuração do repositório (público, Pages pela
branch `gh-pages`, proteção da `main`) está em [`scripts/protect-main.sh`](scripts/protect-main.sh).

O `base` do Astro vem da variável `BASE_PATH` (e a URL do site de `SITE_URL`), então o mesmo
código funciona na raiz local, em `/rondonita/` e em `/rondonita/pr-preview/pr-N/`.

## Estrutura

```
.github/workflows/   ci.yml (checagens) e deploy.yml (Pages + preview de PR)
public/              favicon.svg, og.png, fotos/ (só fotos autorizadas)
src/data/            site.json (conteúdo) e schema.ts (validação zod)
src/styles/          theme.css (design tokens)
src/layouts/         Base.astro (<head>, meta tags, Open Graph)
src/pages/           index.astro (monta as seções em ordem)
src/components/ui/   componentes shadcn/ui (button, card, accordion)
src/components/sections/  Hero, ComoFunciona, Bolsas, QuemSomos, Historias, Faq, Edital, Rodape
scripts/             og.png, resumo do Lighthouse, protect-main.sh
```
