import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { SITE_CONFIG } from '@/config/siteConfig';
import { INSTALL_GUIDES } from '@/data/catalog';
import { cn, isValidUrl, MOTION_EASE } from '@/lib/utils';

interface FinalCtaFooterProps {
  onPendingDownload: (platform: 'android' | 'ios', notice: string) => void;
  onCopyCreatorCode: () => void;
}

const ANDROID_PERKS = [
  'Audio en segundo plano y controles en bloqueo',
  '5 temas personalizables y caché local rápida',
  'Archivo APK directo, sin registro ni anuncios',
];

const IOS_PWA_PERKS = [
  'Instalable en iOS desde Safari sin App Store',
  'Diseño panorámico para Windows y macOS',
  'Actualizaciones automáticas al instante',
];

export function FinalCtaFooter({
  onPendingDownload,
  onCopyCreatorCode,
}: FinalCtaFooterProps) {
  const prefersReduced = useReducedMotion();
  const [installTab, setInstallTab] = useState<'android' | 'ios' | 'desktop'>('android');
  const [copiedCode, setCopiedCode] = useState(false);

  const androidCfg = SITE_CONFIG.downloads.androidApk;
  const iosCfg = SITE_CONFIG.downloads.iosPwa;
  const androidReady = isValidUrl(androidCfg.url);
  const iosReady = isValidUrl(iosCfg.url);

  const activeGuide =
    INSTALL_GUIDES.find((g) => g.id === installTab) ?? INSTALL_GUIDES[0];

  const handleCopy = () => {
    onCopyCreatorCode();
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  const revealProps = {
    initial: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 },
    whileInView: prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5, ease: MOTION_EASE },
  };

  return (
    <>
      {/* ====================================================================
          DESCARGAS E INSTALACIÓN PASO A PASO
          ==================================================================== */}
      <section
        id="descargas"
        className="relative overflow-hidden border-t border-white/15 bg-[#452882] py-24 md:py-32"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 60% at 50% 0%, rgba(169, 112, 255, 0.45) 0%, rgba(79, 48, 148, 0.72) 55%, #452882 100%)',
          }}
          aria-hidden="true"
        />
        <div className="film-grain pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay" />

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <motion.div {...revealProps} className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E2CEFF]">
              [ 04 · DESCARGAS Y GUÍA ]
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl">
              Elige tu plataforma.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E6DBFF] sm:text-lg">
              Gratis, sin cuentas y sin anuncios en{' '}
              <strong className="font-medium text-white">Android</strong>,{' '}
              <strong className="font-medium text-white">iPhone, iPad, Windows y Mac</strong>.
            </p>
          </motion.div>

          {/* Tarjetas de descarga */}
          <motion.div
            {...revealProps}
            className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2"
          >
            {/* Android APK */}
            <article className="studio-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#5C39AD]/75 text-white">
                    <Smartphone className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <Badge tone={androidReady ? 'ready' : 'ice'}>
                    {androidReady ? androidCfg.badgeReady : androidCfg.badgePending}
                  </Badge>
                </div>

                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-white">
                  Android (APK)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E6DBFF]">
                  {androidCfg.subtitle}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  {ANDROID_PERKS.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm text-[#F3EBFF]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E2CEFF]"
                        strokeWidth={1.5}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-2.5">
                <ButtonLink
                  href={androidReady ? androidCfg.url : '#guia-instalacion'}
                  download={androidReady ? androidCfg.fileName : undefined}
                  target={androidReady && !androidCfg.fileName ? '_blank' : undefined}
                  rel={androidReady && !androidCfg.fileName ? 'noopener noreferrer' : undefined}
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    if (!androidReady) {
                      setInstallTab('android');
                      onPendingDownload('android', androidCfg.noticePending);
                    }
                  }}
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  {androidReady ? androidCfg.ctaReady : androidCfg.ctaPending}
                </ButtonLink>
                <span className="text-center font-mono text-[11px] text-[#D8C8FA]">
                  {androidCfg.meta}
                </span>
                {androidReady && androidCfg.sha256 ? (
                  <span
                    className="text-center font-mono text-[10px] text-[#D8C8FA]/75"
                    title={`SHA-256: ${androidCfg.sha256}`}
                  >
                    SHA-256: {androidCfg.sha256.slice(0, 12)}…{androidCfg.sha256.slice(-8)}
                  </span>
                ) : null}
              </div>
            </article>

            {/* iOS & Escritorio PWA */}
            <article className="studio-card flex flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#5C39AD]/75 text-[#E2CEFF]">
                    <Monitor className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <Badge tone={iosReady ? 'ready' : 'default'}>
                    {iosReady ? iosCfg.badgeReady : iosCfg.badgePending}
                  </Badge>
                </div>

                <h3 className="mt-6 text-2xl font-semibold tracking-[-0.025em] text-white">
                  iOS y Escritorio (PWA)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#E6DBFF]">{iosCfg.subtitle}</p>

                <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
                  {IOS_PWA_PERKS.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm text-[#F3EBFF]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#E2CEFF]"
                        strokeWidth={1.5}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-2.5">
                <ButtonLink
                  href={iosReady ? iosCfg.url : '#guia-instalacion'}
                  target={iosReady ? '_blank' : undefined}
                  rel={iosReady ? 'noopener noreferrer' : undefined}
                  variant="secondary"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    if (!iosReady) {
                      setInstallTab('ios');
                      onPendingDownload('ios', iosCfg.noticePending);
                    }
                  }}
                >
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  {iosReady ? iosCfg.ctaReady : iosCfg.ctaPending}
                </ButtonLink>
                <span className="text-center font-mono text-[11px] text-[#D8C8FA]">
                  {iosCfg.meta}
                </span>
              </div>
            </article>
          </motion.div>

          {/* Guía de instalación compacta en 3 pasos */}
          <motion.div
            id="guia-instalacion"
            {...revealProps}
            className="mt-10 rounded-2xl border border-white/15 bg-[#3C2273]/65 p-6 sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-white">
                  Instalación en un minuto
                </h3>
                <p className="mt-1 text-xs text-[#E6DBFF]">{activeGuide.summary}</p>
              </div>

              <div
                className="inline-flex rounded-full border border-white/20 bg-[#311A61]/85 p-1"
                role="tablist"
                aria-label="Seleccionar guía de instalación"
              >
                {INSTALL_GUIDES.map((guide) => (
                  <button
                    key={guide.id}
                    type="button"
                    role="tab"
                    aria-selected={installTab === guide.id}
                    onClick={() => setInstallTab(guide.id)}
                    className={cn(
                      'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      installTab === guide.id
                        ? 'bg-white text-[#3B2172]'
                        : 'text-[#E6DBFF] hover:text-white'
                    )}
                  >
                    {guide.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeGuide.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3"
              >
                {activeGuide.steps.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-xl border border-white/15 bg-[#53339C]/55 p-4"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#D8C8FA]">
                      <span className="text-[#F3EBFF]">[ {step.number} ]</span>
                      <span>{activeGuide.badge}</span>
                    </div>
                    <h4 className="mt-3 text-sm font-semibold text-white">{step.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#E6DBFF]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          FOOTER EDITORIAL MINIMALISTA
          ==================================================================== */}
      <footer className="border-t border-white/15 bg-[#3A2070] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Identidad y código de creador */}
            <div className="lg:col-span-5">
              <a href="#inicio" className="inline-flex items-center gap-2.5">
                <img
                  src="./assets/branding/arixumusic-logo-oscuro.webp"
                  alt="Logo de ArixuMusic"
                  className="h-8 w-8 rounded-full border border-white/25"
                  width={32}
                  height={32}
                />
                <span className="text-sm font-semibold tracking-tight text-white">ArixuMusic</span>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#D8C8FA]">
                {SITE_CONFIG.tagline}. Proyecto comunitario sin fines comerciales, 100% local y sin
                anuncios.
              </p>

              <button
                type="button"
                onClick={handleCopy}
                className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#523196]/80 px-4 py-2 font-mono text-xs text-[#E6DBFF] transition-colors hover:border-[#E2CEFF]/60 hover:text-white cursor-pointer"
              >
                <span>Código Epic / Fortnite:</span>
                <strong className="tracking-wider text-white">
                  {SITE_CONFIG.community.creatorCode}
                </strong>
                {copiedCode ? (
                  <Check className="h-3.5 w-3.5 text-[#E2CEFF]" strokeWidth={1.5} />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#E2CEFF]" strokeWidth={1.5} />
                )}
              </button>
            </div>

            {/* Navegación */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
                Navegación
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#D8C8FA]">
                <li>
                  <a href="#inicio" className="transition-colors hover:text-white">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-white">
                    Esencia
                  </a>
                </li>
                <li>
                  <a href="#pantallas" className="transition-colors hover:text-white">
                    Todas las pantallas
                  </a>
                </li>
                <li>
                  <a href="#descargas" className="transition-colors hover:text-white">
                    Descargas e instalación
                  </a>
                </li>
              </ul>
            </div>

            {/* Comunidad ImArixu */}
            <div className="lg:col-span-4">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-white">
                Comunidad ImArixu
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-[#D8C8FA]">
                {[
                  { label: 'Twitch', url: SITE_CONFIG.community.links.twitch },
                  { label: 'Discord', url: SITE_CONFIG.community.links.discord },
                  { label: 'YouTube', url: SITE_CONFIG.community.links.youtube },
                  { label: 'Instagram', url: SITE_CONFIG.community.links.instagram },
                  { label: 'TikTok', url: SITE_CONFIG.community.links.tiktok },
                  { label: 'Kick', url: SITE_CONFIG.community.links.kick },
                  { label: 'Solo.to', url: SITE_CONFIG.community.links.soloto },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-60" strokeWidth={1.5} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#D8C8FA] md:flex-row md:items-center">
            <p className="max-w-2xl leading-relaxed">
              <strong className="font-medium text-white">Aviso legal:</strong> Proyecto
              comunitario sin fines comerciales para la comunidad de ImArixu. La autoría de cada
              canción y letra pertenece a sus creadores acreditados.
            </p>
            <p className="shrink-0">
              Hecho por{' '}
              <a
                href={SITE_CONFIG.community.developerGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#E2CEFF] hover:underline"
              >
                {SITE_CONFIG.community.developerName} ({SITE_CONFIG.community.developerHandle})
              </a>{' '}
              · Para{' '}
              <a
                href={SITE_CONFIG.community.links.twitch}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white hover:underline"
              >
                {SITE_CONFIG.community.streamerHandle}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
