import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '@/config/siteConfig';

export function BrandMonumentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const mainX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [28, -28]);
  const ghostX = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-42, 42]);

  return (
    <section
      id="marca"
      ref={sectionRef}
      aria-label="Identidad monumental ArixuMusic"
      className="relative overflow-hidden border-y border-white/15 bg-[#452882] py-24 sm:py-32 md:py-40"
    >
      {/* Fondo volumétrico en morado claro estilo Twitch */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(75% 80% at 50% 50%, rgba(169, 112, 255, 0.56) 0%, rgba(119, 44, 232, 0.45) 48%, #452882 100%)',
          }}
        />
        <div className="film-grain absolute inset-0 opacity-[0.04] mix-blend-overlay" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E6DBFF]">
          <span>[ {SITE_CONFIG.community.streamerHandle} ]</span>
          <span className="h-px w-6 bg-white/30" aria-hidden="true" />
          <span>[ {SITE_CONFIG.catalogStats.tracks} TEMAZOS ]</span>
          <span className="h-px w-6 bg-white/30" aria-hidden="true" />
          <span>[ ANDROID &amp; WEB PWA ]</span>
        </div>

        {/* Tipografía display gigante a todo ancho */}
        <div className="relative flex w-full select-none items-center justify-center py-2">
          <motion.span
            style={{ x: ghostX }}
            aria-hidden="true"
            className="monument-stroke pointer-events-none absolute whitespace-nowrap text-[clamp(4.4rem,16.8vw,17.5rem)] font-extrabold leading-[0.86] tracking-[-0.055em] will-change-transform"
          >
            ArixuMusic
          </motion.span>

          <motion.h2
            style={{ x: mainX }}
            className="relative z-10 m-0 whitespace-nowrap bg-gradient-to-b from-white via-[#F3EBFF] to-[#D6BAFF]/85 bg-clip-text text-[clamp(4.1rem,15.6vw,16.2rem)] font-extrabold leading-[0.88] tracking-[-0.055em] text-transparent will-change-transform"
          >
            ArixuMusic
          </motion.h2>
        </div>

        <p className="mt-8 max-w-xl text-sm leading-relaxed text-[#E6DBFF] sm:text-base">
          Todas las pantallas reales de la aplicación, diseñadas para escuchar la música de la
          comunidad sin distracciones ni anuncios.
        </p>
      </div>
    </section>
  );
}
