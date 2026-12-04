import { useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Instagram from "@/components/IconeInstagram";
import { Button } from "@/components/ui/button";

interface Reel {
  url: string;
  titulo: string;
}

interface Props {
  texto: string;
  reels: Reel[];
  instagram: string;
  instagramUsuario: string;
}

/** Converte https://www.instagram.com/reel/ID/ em URL de embed. */
function embedUrl(url: string) {
  const m = /instagram\.com\/(reel|p)\/([^/?#]+)/.exec(url);
  return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed` : null;
}

/**
 * Ilha React: carrossel de Reels.
 * O iframe do Instagram só carrega quando a pessoa toca no vídeo (fachada),
 * para não pesar a página nem chamar terceiros antes da hora.
 */
export default function Historias({ texto, reels, instagram, instagramUsuario }: Props) {
  const trilho = useRef<HTMLUListElement>(null);
  const [abertos, setAbertos] = useState<Record<string, boolean>>({});

  const rolar = (dir: 1 | -1) => {
    const el = trilho.current;
    if (!el) return;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduzir ? "auto" : "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="historias"
        className="overflow-hidden bg-ro-verde-claro px-5 py-16 sm:py-24"
        aria-labelledby="historias-titulo"
      >
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold tracking-widest text-ro-verde-escuro uppercase">
            Histórias
          </p>
          <h2
            id="historias-titulo"
            className="mt-2 text-3xl font-extrabold text-ro-azul-escuro sm:text-4xl"
          >
            De RO ao ITA, contado por quem foi
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">{texto}</p>

          {reels.length > 0 ? (
            <>
              <ul
                ref={trilho}
                className="mt-8 flex snap-x snap-mandatory [scrollbar-width:thin] gap-4 overflow-x-auto pb-4"
                aria-label="Reels dos iteanos de Rondônia"
              >
                {reels.map((r) => {
                  const src = embedUrl(r.url);
                  return (
                    <motion.li
                      key={r.url}
                      className="w-[78%] shrink-0 snap-start sm:w-[320px]"
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="aspect-[9/16] overflow-hidden rounded-2xl bg-ro-azul-escuro shadow-cartao">
                        {abertos[r.url] && src ? (
                          <iframe
                            src={src}
                            title={r.titulo}
                            className="size-full border-0"
                            loading="lazy"
                            allow="encrypted-media; picture-in-picture"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => setAbertos((a) => ({ ...a, [r.url]: true }))}
                            className="flex size-full flex-col items-center justify-center gap-4 p-6 text-center text-white"
                          >
                            <span className="flex size-16 items-center justify-center rounded-full bg-ro-amarelo text-ro-azul-escuro">
                              <Play className="size-8" aria-hidden="true" />
                            </span>
                            <span className="font-display text-lg font-bold">{r.titulo}</span>
                            <span className="text-sm text-blue-100">Toque para assistir</span>
                          </button>
                        )}
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
              {reels.length > 1 && (
                <div className="mt-2 flex gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="size-11"
                    onClick={() => rolar(-1)}
                    aria-label="Reel anterior"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="size-11"
                    onClick={() => rolar(1)}
                    aria-label="Próximo reel"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </Button>
                </div>
              )}
            </>
          ) : null}

          <a
            href={instagram}
            target="_blank"
            rel="noopener"
            className="mt-8 flex min-h-14 items-center gap-4 rounded-2xl bg-white p-5 shadow-cartao hover:bg-white/80"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ro-azul text-white">
              <Instagram className="size-6" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-lg font-bold text-ro-azul-escuro">
                Assista às histórias no Instagram
              </span>
              <span className="block text-base text-slate-700">
                {instagramUsuario}: novos vídeos chegando
              </span>
            </span>
          </a>
        </div>
      </section>
    </MotionConfig>
  );
}
