import { z } from "zod";
import raw from "./site.json";

const url = z.url();
/** Link que ainda pode não existir (null = "em breve"). */
const urlOpcional = z.url().nullable();
/** Caminho de imagem dentro de public/ (ex.: "fotos/pablo.jpg"), ou null. */
const imagem = z.string().min(1).nullable();

export const siteSchema = z.object({
  meta: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(50).max(170),
    idioma: z.string(),
    ogImagem: z.string(),
    ogAlt: z.string(),
  }),
  links: z.object({
    listaDeInteresse: url,
    inscricao: urlOpcional,
    instagram: url,
    instagramUsuario: z.string(),
    email: z.email(),
  }),
  edital: z.object({
    url: urlOpcional,
    rotuloPublicado: z.string(),
    rotuloEmBreve: z.string(),
  }),
  hero: z.object({
    titulo: z.string(),
    subtitulo: z.string(),
    texto: z.string(),
    cta: z.string(),
    aviso: z.string(),
  }),
  passos: z.array(z.object({ titulo: z.string(), texto: z.string() })).length(3),
  bolsas: z.object({
    online: z.object({ quantidade: z.string(), titulo: z.string(), texto: z.string() }),
    presencial: z.object({ quantidade: z.string(), titulo: z.string(), texto: z.string() }),
    porSerie: z.array(
      z.object({
        serie: z.string(),
        online: z.number().int().nonnegative(),
        presencial: z.number().int().nonnegative(),
      }),
    ),
    notaSerie: z.string(),
    escolas: z.array(z.object({ nome: z.string(), logo: imagem })),
  }),
  prova: z.object({
    local: z.string(),
    horario: z.string(),
    questoes: z.string(),
    /** Só preencher depois que o edital oficial for publicado. */
    data: z.string().nullable(),
  }),
  fundadores: z.array(
    z.object({
      nome: z.string(),
      turma: z.string(),
      linha: z.string(),
      /** Só fotos autorizadas, em public/fotos/. */
      foto: imagem,
    }),
  ),
  quemSomosTexto: z.string(),
  ressalva: z.string().includes("ITA"),
  historias: z.object({
    texto: z.string(),
    /** URLs de Reels do Instagram (https://www.instagram.com/reel/ID/), só com autorização. */
    reels: z.array(
      z.object({
        url: z.url().regex(/instagram\.com\/(reel|p)\//),
        titulo: z.string(),
      }),
    ),
  }),
  faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).min(1),
});

export type Site = z.infer<typeof siteSchema>;

/** Conteúdo validado. Um erro aqui quebra o build: é de propósito. */
export const site: Site = siteSchema.parse(raw);
