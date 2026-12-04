<!--
Cópia de referência do briefing. A FONTE DA VERDADE é o Google Drive:
pasta "planejamento" → RondonITA-contexto-site.md (buscar pelo nome; o id muda a cada atualização).
Lido em: 04/12/2026 (arquivo modificado no Drive em 04/12/2026 12:37 UTC, versão v4).
Omitidos nesta cópia por o repositório ser público: o link da minuta do edital (não publicar)
e o link de convite da comunidade do WhatsApp (restrita a candidatos e responsáveis).
-->

# RondonITA — contexto para criar o site

Este arquivo serve de briefing para uma IA (Claude Code, por exemplo) construir o site do RondonITA. Foi escrito em 04/12/2026 (v4: arquitetura final, pastas, repositório e prompt de MVP com CI/CD), com base no status do projeto e na minuta v2 do edital.

## 1. O projeto em uma frase

O RondonITA é um projeto de iteanos de Rondônia para levar mais estudantes rondonienses ao ITA. Ele faz isso com uma prova de bolsas em Porto Velho que dá acesso a cursinhos preparatórios de ponta.

## 2. Quem está por trás

- **Pablo Carvalho**: aluno de Engenharia de Computação no ITA (turma 2027), nascido em Porto Velho. Cuida do Instagram, da comunicação e da tecnologia.
- **Alex Pereira**: Engenharia de Computação no ITA (turma 2004), presidente da AEITA, a associação de ex-alunos do ITA.
- **Major-Brigadeiro Eliezer**: Engenharia Aeronáutica no ITA (turma 1987), três estrelas, o posto mais alto que um engenheiro do ITA pode alcançar. Ajudou a criar o grupo do zero.

O projeto nasceu num jantar em 11/10/2026. Os três cofundadores tocam tudo; outros iteanos de RO participam do grupo e contam suas histórias no Instagram.

**Ressalva obrigatória no site:** a iniciativa é dos organizadores e não é uma realização nem tem chancela institucional do ITA (item 12.4 do edital).

## 3. A oferta

- **Escolas parceiras:** Ari de Sá, Farias Brito e Poliedro.
- **Bolsas:** até 20 bolsas online integrais (100% do curso em 2027, mais o material digital) e 3 oportunidades presenciais, com desconto de até 100% definido pela escola, em São José dos Campos (SP) ou Fortaleza (CE).
- **Distribuição por série (cursada em 2026):** 1º ano: 6 online. 2º ano: 6 online. 3º ano: 8 online e 3 presenciais.
- **Quem pode:** nascidos em Rondônia (morando em qualquer lugar), matriculados no 1º, 2º ou 3º ano do Ensino Médio em 2026, de escola pública ou particular, sem limite de renda.
- **Prova:** gratuita e presencial em Porto Velho (Colégio dos Bombeiros), das 14h às 18h. São 45 questões objetivas: 15 de matemática, 15 de física e 15 de química, com prova diferente para cada série. Não há desconto por erro.
- **Datas:** a definir. Não colocar data no site até o edital ser publicado.

## 4. Links e canais

- Instagram: https://www.instagram.com/rondon_ita/ (bio: "Iteanos de Rondônia abrindo caminho pra próxima geração ✈️ / Histórias reais de RO ao ITA / Sonha com o ITA e é de Porto Velho? Fica de olho 👀")
- Lista de interesse (Tally, publicada): https://tally.so/r/X5WAWL
- Edital v2 (minuta, em revisão jurídica, **não publicar**): link omitido nesta cópia (ver o briefing no Drive).
- Inscrição oficial: link a definir quando o edital sair.
- Comunidade de avisos no WhatsApp (só candidatos e responsáveis): link omitido nesta cópia (ver o briefing no Drive).
- E-mail da comissão: rondonita069@gmail.com

## 5. Estrutura do site (uma página só, mobile first)

O público é o estudante de Porto Velho no celular, vindo do Instagram. A página tem um objetivo só: fazer ele entrar na lista de interesse (depois, se inscrever na prova).

1. **Abertura:** título "De Rondônia para o ITA" e subtítulo "Iteanos de Rondônia abrindo caminho pra próxima geração". Um botão principal, "Quero participar", que leva ao Tally.
2. **Como funciona, em 3 passos:** (1) entra na lista e se inscreve, (2) faz a prova gratuita em Porto Velho, (3) ganha a bolsa num cursinho de ponta.
3. **As bolsas:** os números (20 online integrais e 3 presenciais), a tabela por série e os logos ou nomes das 3 escolas parceiras.
4. **Quem somos:** os três cofundadores, com foto, turma e uma linha cada, e a ressalva sobre o ITA.
5. **Histórias:** os Reels dos iteanos de RO incorporados (hoje são 2 no @rondon_ita, e mais vídeos estão sendo coletados).
6. **Perguntas frequentes:** tiradas do edital, como "Moro fora de RO, posso?" (sim, se nasceu em RO), "Tem limite de renda?" (não), "Quanto custa?" (nada), "Já terminei o Ensino Médio, posso?" (não), "Quem paga a viagem até a prova?" (o candidato), "A lista de interesse é a inscrição?" (não).
7. **Edital:** botão de download, visível só quando o edital for publicado. Até lá, mostrar "Edital em breve".
8. **Rodapé:** Instagram, contato da comissão (rondonita069@gmail.com) e a ressalva.

## 6. Regras de conteúdo

- Não prometer bolsa a ninguém: a lista de interesse não é a inscrição e não garante vaga.
- Não usar o logo oficial do ITA nem sugerir que o ITA organiza o projeto.
- Não publicar datas antes do edital oficial.
- Fotos de alunos, só com autorização. Fotos de menores, nunca sem autorização do responsável.
- Tom: direto, inspirador e local. Rondônia e Porto Velho no centro, sem tom de caridade.

## 7. Identidade visual

- As cores vêm da bandeira de Rondônia, que é a foto de perfil do Instagram: azul, amarelo, verde e a estrela branca.
- Visual limpo, com bastante contraste e botões grandes, pensado para o celular.

## 8. Arquitetura (aprovada em 04/12/2026, padrão de sites em teste)

O site do RondonITA é o primeiro a usar o **molde novo** de sites do Pablo. Se ele funcionar bem, o site da Kithara e os outros migram para o mesmo molde trocando só o tema e o conteúdo.

**Stack:** Astro (roda sobre o Vite) + React em ilhas + TypeScript + Tailwind CSS v4 + shadcn/ui + Motion + Lucide + Fontsource. Deploy no GitHub Pages via GitHub Actions.

| Ferramenta | Para que serve aqui | Site |
| - | - | - |
| Astro | Monta o site e gera HTML estático. Cada página é um arquivo, e o JavaScript só vai para o navegador onde há interação. | https://astro.build |
| Vite | Motor por baixo do Astro: servidor local rápido, recarga instantânea e build. Vem junto, sem configurar. | https://vite.dev |
| React | Usado só nas partes interativas (perguntas frequentes e carrossel de Reels), como "ilhas" dentro das páginas Astro. | https://react.dev |
| TypeScript | JavaScript com tipos, para pegar erros antes de publicar. | https://www.typescriptlang.org |
| Tailwind CSS v4 | Estiliza com classes direto no HTML, sem CSS solto. O tema (cores, fontes, raios) fica num arquivo só. | https://tailwindcss.com |
| shadcn/ui | Componentes bonitos e acessíveis (botão, card, accordion, dialog) que são copiados para dentro do projeto e podem ser editados. | https://ui.shadcn.com |
| Motion | Animações suaves de entrada e transição, respeitando a opção "reduzir movimento". | https://motion.dev |
| Lucide | Biblioteca de ícones consistentes. | https://lucide.dev |
| Fontsource | Fontes hospedadas no próprio site, sem depender do Google Fonts. | https://fontsource.org |
| GitHub Pages + Actions | Hospedagem grátis; cada push na main publica sozinho. | https://docs.github.com/pages |
| Lighthouse | Mede velocidade, acessibilidade e SEO; meta acima de 95 no celular. | https://developer.chrome.com/docs/lighthouse |

**Estrutura de pastas:**
```
rondonita/
├── .github/workflows/deploy.yml   # build e publicação no GitHub Pages; preview de PR
├── public/                        # arquivos servidos como estão
│   ├── favicon.svg                # bandeira de RO
│   ├── og.png                     # imagem da prévia no WhatsApp e no Instagram
│   └── fotos/                     # só fotos autorizadas
├── src/
│   ├── data/site.json             # datas, links, números, escolas, status do edital
│   ├── styles/theme.css           # design tokens: cores de RO, fontes, raios, sombras
│   ├── layouts/Base.astro         # <head>, meta tags, og:image, fontes
│   ├── pages/index.astro          # a página: monta as seções em ordem
│   ├── components/
│   │   ├── ui/                    # componentes shadcn (button, card, accordion)
│   │   └── sections/              # um arquivo por bloco da página
│   │       ├── Hero.astro
│   │       ├── ComoFunciona.astro
│   │       ├── Bolsas.astro
│   │       ├── QuemSomos.astro
│   │       ├── Historias.tsx      # ilha React (carrossel)
│   │       ├── Faq.tsx            # ilha React (accordion)
│   │       ├── Edital.astro
│   │       └── Rodape.astro
│   └── lib/utils.ts               # helper do shadcn
├── astro.config.mjs               # Astro + React + Tailwind
├── components.json                # configuração do shadcn
├── CLAUDE.md                      # regras do projeto para o Claude Code (resumo deste briefing)
└── README.md                      # como rodar, editar o site.json e publicar
```

**Como os dados fluem:** `site.json` → seções → `index.astro` → HTML estático → GitHub Pages. Para atualizar datas ou o link do edital, só se edita o `site.json`.

**Molde reutilizável:** depois que o site estiver no ar, extrair um repo `site-template` com tudo, menos o conteúdo e o tema. Um site novo = copiar o molde, trocar `theme.css`, `site.json` e as seções.

## 9. Repositório (decisões de 04/12/2026)

- **Público:** é obrigatório para o GitHub Pages grátis, e o conteúdo é público de qualquer forma. Nunca versionar respostas do Tally, a minuta do edital ou dados de alunos.
- **Fora da org kithara-tech:** o RondonITA é um projeto social com três cofundadores e não pertence à Kithara. O repo fica na conta pessoal do Pablo ou numa org própria `rondonita`.
- **Padrão de projeto:** copiar do kithara-tech/kithara-tech.github.io o deploy, o preview de PR e as regras de conteúdo, mas não a identidade visual.
- **Logo depois de criar o repo:** liberar o acesso do app do Claude no GitHub (github.com/apps/claude → Configure → incluir o repo, ou "All repositories"). Da outra vez, o push deu 403 por isso.

## 10. Prompt para o Claude Code (MVP completo)

O briefing mora só no Drive. O Claude Code lê direto de lá pelo conector do Google Drive (o mesmo do claude.ai, logado com a conta pablocnsantos2). Sempre buscar pelo nome na pasta, porque a cada atualização o arquivo ganha um id novo.

```
Você vai criar o MVP do site do RondonITA de ponta a ponta.

0. BRIEFING (fonte da verdade, no Google Drive)
- Use o conector do Google Drive para abrir a pasta "planejamento"
  (https://drive.google.com/drive/folders/191R9aZaQ1D5ZGN-a4LcZ5UArUGFyeVO0) e leia inteiro o
  arquivo RondonITA-contexto-site.md mais recente (se houver mais de um, o de modificação mais nova).
- Seções 1 a 7 são conteúdo e regras, 8 e 9 são arquitetura e repositório. Siga à risca.
- Se o conector do Drive não estiver disponível nesta sessão, pare e me avise antes de fazer
  qualquer coisa; não invente conteúdo.

1. REPOSITÓRIO
- Crie o repo público `rondonita` na minha conta pessoal do GitHub (não na org kithara-tech),
  com o gh CLI. Salve uma cópia do briefing em docs/briefing.md, com a data da leitura no topo
  (o Drive continua sendo a fonte; a cópia é só referência no repo).
- Logo após criar, me avise para eu liberar o repo no app do Claude no GitHub
  (github.com/apps/claude → Configure) antes de qualquer push.

2. PROJETO (stack da seção 8)
- Scaffold com `npm create astro@latest` (TypeScript strict) + integração React +
  Tailwind v4 (@tailwindcss/vite) + shadcn/ui (button, card, accordion) + Motion + Lucide +
  Fontsource. Estrutura de pastas exatamente como a seção 8.
- Tema em src/styles/theme.css com as cores da bandeira de Rondônia (azul, amarelo, verde e branco)
  como design tokens. Todo conteúdo variável em src/data/site.json (tipado com um schema zod).
- Implemente as 8 seções da seção 5 do briefing, mobile first (390px), toques de pelo menos 44px,
  contraste AA, animações com Motion respeitando prefers-reduced-motion.
- Meta tags completas e og.png 1200x630 gerada com a identidade do site, para a prévia no WhatsApp.
- `base` do Astro configurável por variável de ambiente, para funcionar no Pages e nos previews.

3. QUALIDADE
- Scripts: dev, build, preview, lint (ESLint), format (Prettier), check (astro check / tsc).
- CLAUDE.md com as regras do projeto (resumo das seções 6, 8 e 9) e README.md explicando como
  rodar, como editar o site.json e como publicar.

4. CI/CD (GitHub Actions)
- ci.yml em todo PR: install com cache, lint, check, build e Lighthouse CI no build
  (meta: performance, acessibilidade, SEO e boas práticas acima de 95 no mobile).
- deploy.yml no push na main: build e publicação no GitHub Pages.
- Preview de PR: publique cada PR em /pr-preview/pr-N/ (rossjrw/pr-preview-action no branch
  gh-pages, como no repo kithara-tech/kithara-tech.github.io), com comentário automático no PR
  com o link, e remova o preview quando o PR fechar. Se o Pages for servido pelo branch gh-pages,
  o deploy da main também vai para lá; garanta que um não apague o outro.
- Dependabot semanal para npm e GitHub Actions.

5. PROTEÇÃO DA MAIN
- Proteja a main via gh api: exigir PR (sem push direto), exigir o check do ci.yml passando,
  exigir branch atualizado, bloquear force-push e exclusão, histórico linear. Como sou o único
  dono, não exija aprovação de outra pessoa (senão eu me travo).
- Se a API recusar alguma configuração, gere scripts/protect-main.sh com os comandos para eu
  rodar no meu terminal, e me diga.

6. FLUXO DE ENTREGA
- Faça o primeiro commit (scaffold + CI) direto na main antes de ligar a proteção. Daí em diante,
  tudo por branch + PR.
- Abra um PR "feat: MVP do site" com as seções. Antes de abrir, rode o build local e me mostre
  uma captura em 390px. No PR, mostre o link do preview e o resultado do Lighthouse.
- No fim, me entregue: link do repo, link do site na main, link do preview do PR e uma lista
  curta do que ficou pendente (itens da seção 11 do briefing).

Regras de conteúdo que não podem ser quebradas: nenhuma data de prova, nome de aluno ou promessa
de bolsa além do que o briefing permite; manter a ressalva de que o projeto não tem chancela do
ITA; o botão de edital mostra "Em breve" enquanto site.json não tiver o link; nada de dados de
alunos, respostas do Tally ou minuta do edital no repo.
```

## 11. O que falta antes de publicar o site

- Datas oficiais e o link da inscrição.
- O edital revisado pela Sofia (advogada parceira) e publicado.
- (Resolvido: o contato da comissão é rondonita069@gmail.com.)
- Fotos dos cofundadores e autorização para usar as histórias.
- Confirmar se as escolas permitem usar os logos delas.
