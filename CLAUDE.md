# RondonITA: regras do projeto

Siga as regras gerais de https://github.com/pablocarvalho0/padroes (CLAUDE-base.md, NOVO-PROJETO.md e decisoes/). Em conflito, este arquivo vence.

Site de uma página do RondonITA: iteanos de Rondônia levando mais estudantes rondonienses ao ITA,
com uma prova de bolsas gratuita em Porto Velho.

## Fonte do briefing

- **A fonte da verdade é o Google Drive**: pasta "planejamento", arquivo `RondonITA-contexto-site.md`
  (buscar sempre pelo nome, o id muda a cada atualização; se houver mais de um, o mais recente).
- `docs/briefing.md` é só uma cópia de referência, com a data da leitura no topo. Se o Drive estiver
  disponível, leia de lá antes de mudar conteúdo. Não invente conteúdo que não esteja no briefing.

## Regras de conteúdo (seção 6 do briefing; não quebrar)

- Não prometer bolsa: a lista de interesse **não é** a inscrição e não garante vaga nem bolsa.
- Não usar o logo do ITA nem sugerir que o ITA organiza o projeto. Manter **sempre** a ressalva
  (`site.json` → `ressalva`): iniciativa dos organizadores, sem realização nem chancela do ITA.
- Nenhuma data de prova antes do edital oficial (`prova.data` fica `null`).
- O botão do edital mostra "Edital em breve" enquanto `edital.url` for `null`.
- Fotos de alunos só com autorização; de menores, nunca sem autorização do responsável.
  Nenhum nome de aluno além dos cofundadores listados no briefing.
- Tom: direto, inspirador e local. Rondônia e Porto Velho no centro, sem tom de caridade.
- **Nunca versionar**: respostas do Tally, dados de alunos, a minuta do edital (nem o link dela)
  ou o link de convite da comunidade do WhatsApp. O repositório é público.

## Arquitetura (seção 8)

- Astro (estático) + ilhas React só onde há interação (`Faq.tsx`, `Historias.tsx`) + TypeScript
  strict + Tailwind CSS v4 (`@tailwindcss/vite`) + shadcn/ui (`src/components/ui`) + Motion +
  Lucide + Fontsource. Sem Google Fonts nem scripts de terceiros carregados de início.
- Fluxo de dados: `src/data/site.json` → validado por `src/data/schema.ts` (zod; erro quebra o
  build) → seções em `src/components/sections/` → `src/pages/index.astro` → HTML estático.
- Todo conteúdo variável fica em `site.json`. Tema (cores de RO, fontes, raios) só em
  `src/styles/theme.css`. Molde reutilizável: um site novo troca `theme.css`, `site.json` e seções.
- `base` vem de `BASE_PATH` (e `SITE_URL`) no ambiente: `/rondonita/` na main,
  `/rondonita/pr-preview/pr-N/` nos previews. Links internos usam `withBase()` / `BASE_URL`.
- Mobile first (390px), toques ≥ 44px, contraste AA, animações respeitando
  `prefers-reduced-motion`; conteúdo nunca nasce escondido no HTML.
- Lucide não tem ícones de marca: o do Instagram está em `src/components/IconeInstagram.tsx`.
- `public/og.png` é gerada por `npm run og` a partir de `scripts/og/og.html`.

## Repositório e fluxo (seção 9)

- Repo público (exigência do Pages grátis), na org `mentoria-pablo` (tudo de educação) desde 10/12/2026; o endereço antigo redireciona.
- Padrão do kithara-tech.github.io: deploy na gh-pages + preview de PR com rossjrw/pr-preview-action.
- `main` protegida: tudo por branch + PR, check `ci` passando, branch atualizado, histórico linear.
- Antes de abrir PR: `npm run lint && npm run format:check && npm run check && npm run build`.
- Meta do Lighthouse no mobile: ≥ 95 em performance, acessibilidade, boas práticas e SEO.
