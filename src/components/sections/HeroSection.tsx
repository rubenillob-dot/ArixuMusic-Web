import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Download, Smartphone } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { HeroStage } from '@/components/sections/HeroStage';
import { SITE_CONFIG } from '@/config/siteConfig';
import { isValidUrl, MOTION_EASE } from '@/lib/utils';

interface HeroSectionProps {
  onPendingDownload: (platform: 'android' | 'ios', notice: string) => void;
}

export function HeroSection({ onPendingDownload }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const androidCfg = SITE_CONFIG.downloads.androidApk;
  const iosCfg = SITE_CONFIG.downloads.iosPwa;
  const androidReady = isValidUrl(androidCfg.url);
  const iosReady = isValidUrl(iosCfg.url);

  return (
    <section id="inicio" className="relative pt-14 pb-24 sm:pt-20 md:pt-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge tone="accent" dotColor="#C084FC" className="mb-6">
            {SITE_CONFIG.community.streamerHandle} · {SITE_CONFIG.versionLabel}
          </Badge>

          <h1 className="text-5xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#FAFAFA] sm:text-6xl md:text-7xl">
            Los temazos del directo.
            <span className="block text-[#A1A1B3]">En tu bolsillo.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1B3] md:text-lg">
            {SITE_CONFIG.catalogStats.tracks} canciones, {SITE_CONFIG.catalogStats.eras} eras y
            letras completas del canal de{' '}
            <strong className="font-medium text-[#FAFAFA]">
              {SITE_CONFIG.community.streamerHandle}
            </strong>
            . Gratis, sin anuncios y 100% local en Android, iPhone, Windows y Mac.
          </p>

          {/* 2 botones: primario con acento #C084FC + secundario sutil */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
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
          </div>

          {/* Métricas mono discretas */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-[#727285]">
            <span>
              <strong className="font-medium text-[#FAFAFA]">29</strong> temazos reales
            </span>
            <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
            <span>
              <strong className="font-medium text-[#FAFAFA]">3</strong> eras ·{' '}
              <strong className="font-medium text-[#FAFAFA]">4</strong> playlists
            </span>
            <span className="h-1 w-1 rounded-full bg-white/20" aria-hidden="true" />
            <span>
              <strong className="font-medium text-[#FAFAFA]">0</strong> anuncios · 100% local
            </span>
          </div>
        </motion.div>

        {/* Contenedor visual protagonista */}
        <HeroStage />
      </div>
    </section>
  );
}
