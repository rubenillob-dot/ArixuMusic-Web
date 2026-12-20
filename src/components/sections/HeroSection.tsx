import { lazy, Suspense, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowUpRight, Download, Smartphone } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { WebGLErrorBoundary } from '@/components/effects/WebGLErrorBoundary';
import { HeroVinylShowcase } from '@/components/effects/HeroVinylShowcase';
import { SITE_CONFIG } from '@/config/siteConfig';
import { isValidUrl, MOTION_EASE } from '@/lib/utils';

const HeroShaderCanvas = lazy(() => import('@/components/effects/HeroShaderCanvas'));

interface HeroSectionProps {
  onPendingDownload: (platform: 'android' | 'ios', notice: string) => void;
}

export function HeroSection({ onPendingDownload }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion() ?? false;
  const [webglActive, setWebglActive] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Profundidad sutil al salir del hero (desactivada si reduced-motion)
  const phoneFrontY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -48]);
  const phoneBackY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, -20]);
  const ringsScale = useTransform(scrollYProgress, [0, 1], prefersReduced ? [1, 1] : [1, 1.09]);

  const androidCfg = SITE_CONFIG.downloads.androidApk;
  const iosCfg = SITE_CONFIG.downloads.iosPwa;
  const androidReady = isValidUrl(androidCfg.url);
  const iosReady = isValidUrl(iosCfg.url);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#020307] pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* ====================================================================
          FONDO ATMOSFÉRICO: FALLBACK CSS EQUIVALENTE + SHADER WEBGL LIGERO
          Paleta estricta en azul oscuro profundo, negro y blanco
          ==================================================================== */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Fallback CSS siempre presente para carga instantánea, reduced-motion o sin WebGL */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(85% 65% at 62% 28%, rgba(16, 44, 96, 0.72) 0%, rgba(7, 17, 38, 0.88) 46%, #020307 100%)',
          }}
        />

        {!webglActive ? (
          <>
            <div
              className="animate-volumetric-a absolute -top-1/4 right-[-12%] h-[82vh] w-[72vw] rounded-full blur-[120px]"
              style={{
                background:
                  'radial-gradient(circle at 42% 45%, rgba(59, 130, 246, 0.30) 0%, rgba(29, 78, 216, 0.15) 42%, transparent 72%)',
              }}
            />
            <div
              className="animate-volumetric-b absolute bottom-[-22%] left-[-10%] h-[68vh] w-[62vw] rounded-full blur-[130px]"
              style={{
                background:
                  'radial-gradient(circle at 50% 50%, rgba(219, 234, 254, 0.10) 0%, rgba(15, 36, 78, 0.22) 48%, transparent 74%)',
              }}
            />
          </>
        ) : null}

        {/* Shader WebGL ligero con carga diferida y ErrorBoundary */}
        <WebGLErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <HeroShaderCanvas
              containerRef={sectionRef}
              reducedMotion={prefersReduced}
              onStatusChange={setWebglActive}
            />
          </Suspense>
        </WebGLErrorBoundary>

        {/* Anillos sónicos / vinilo minimalistas en blanco translúcido */}
        <motion.svg
          style={{ scale: ringsScale }}
          viewBox="0 0 1200 1200"
          fill="none"
          className="absolute left-1/2 top-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 opacity-35"
        >
          <circle cx="600" cy="600" r="240" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <circle cx="600" cy="600" r="360" stroke="rgba(147,197,253,0.08)" strokeWidth="1" />
          <circle cx="600" cy="600" r="490" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
          <circle cx="600" cy="600" r="590" stroke="rgba(147,197,253,0.04)" strokeWidth="1" />
          <line x1="0" y1="600" x2="1200" y2="600" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          <line x1="600" y1="0" x2="600" y2="1200" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
        </motion.svg>

        {/* Grano fino cuando el fallback CSS está activo (el shader incluye su propio grano) */}
        {!webglActive ? (
          <div className="film-grain absolute inset-0 opacity-[0.045] mix-blend-overlay" />
        ) : null}

        {/* Viñeta inferior hacia negro puro para transición limpia al About */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#020307] via-[#020307]/70 to-transparent" />
      </div>

      {/* ====================================================================
          CONTENIDO EDITORIAL DEL HERO
          ==================================================================== */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6">
        {/* Franja superior de metadatos estilo estudio editorial */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]"
        >
          <span>[ 01 · {SITE_CONFIG.community.streamerHandle} ]</span>
          <span className="hidden sm:inline">
            [ {SITE_CONFIG.catalogStats.tracks} TEMAZOS · {SITE_CONFIG.catalogStats.eras} ERAS ·
            100% LOCAL ]
          </span>
          <span className="text-white/80">[ {SITE_CONFIG.versionLabel} ]</span>
        </motion.div>

        {/* Cuerpo principal: Titular contundente + Vinilo 3D protagonista */}
        <div className="my-auto grid grid-cols-1 items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10 lg:py-16">
          {/* Izquierda: Titular protagonista + Copy + CTAs */}
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: MOTION_EASE }}
              className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#93C5FD]"
            >
              Reproductor musical comunitario
            </motion.p>

            <motion.h1
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: MOTION_EASE }}
              className="text-5xl font-bold leading-[0.98] tracking-[-0.045em] text-white sm:text-7xl xl:text-[5.25rem]"
            >
              ArixuMusic.
              <span className="mt-2 block font-medium text-[#94A3B8]">
                El directo, en tu bolsillo.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: MOTION_EASE }}
              className="mt-7 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
            >
              Las {SITE_CONFIG.catalogStats.tracks} canciones, letras sincronizadas y el lore de{' '}
              <strong className="font-medium text-white">
                {SITE_CONFIG.community.streamerHandle}
              </strong>{' '}
              y los {SITE_CONFIG.community.communityName} en una app gratuita, sin anuncios y
              pensada para Android, iOS y escritorio.
            </motion.p>

            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: MOTION_EASE }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <ButtonLink
                href={androidReady ? androidCfg.url : '#descargas'}
                target={androidReady ? '_blank' : undefined}
                rel={androidReady ? 'noopener noreferrer' : undefined}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => {
                  if (!androidReady) {
                    onPendingDownload('android', androidCfg.noticePending);
                  }
                }}
              >
                <Download className="h-4 w-4" strokeWidth={1.5} />
                {androidReady ? androidCfg.ctaReady : androidCfg.ctaPending}
              </ButtonLink>

              <ButtonLink
                href={iosReady ? iosCfg.url : '#descargas'}
                target={iosReady ? '_blank' : undefined}
                rel={iosReady ? 'noopener noreferrer' : undefined}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => {
                  if (!iosReady) {
                    onPendingDownload('ios', iosCfg.noticePending);
                  }
                }}
              >
                {iosReady ? (
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <Smartphone className="h-4 w-4" strokeWidth={1.5} />
                )}
                {iosReady ? iosCfg.ctaReady : iosCfg.ctaPending}
              </ButtonLink>
            </motion.div>
          </div>

          {/* Derecha: Vinilo protagonista con relieve 3D y reflejo especular controlado */}
          <HeroVinylShowcase
            phoneFrontY={phoneFrontY}
            phoneBackY={phoneBackY}
            reducedMotion={prefersReduced}
          />
        </div>

        {/* Pie del Hero con guía de scroll */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex items-center justify-between border-t border-white/[0.08] pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#64748B]"
        >
          <span>ANDROID · IOS · WINDOWS · MAC</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 text-[#94A3B8] transition-colors hover:text-white"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
