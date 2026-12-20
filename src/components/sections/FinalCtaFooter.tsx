import { motion, useReducedMotion } from 'motion/react';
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
import { isValidUrl, MOTION_EASE } from '@/lib/utils';

interface FinalCtaFooterProps {
  onPendingDownload: (platform: 'android' | 'ios', notice: string) => void;
  onCopyCreatorCode: () => void;
}

const ANDROID_PERKS = [
  'Audio en segundo plano y controles en bloqueo',
  'Temas personalizables y caché local rápida',
  'Archivo APK directo, sin registro ni anuncios',
];

const IOS_PWA_PERKS = [
  'Instalable en iOS desde Safari sin App Store',
  'Diseño panorámico para Windows y macOS',
  'Actualizaciones automáticas al instante',
];

const COMPAT_ITEMS = [
  { os: 'Android', format: 'APK · 8.0+', note: 'Audio en segundo plano' },
  { os: 'iPhone / iPad', format: 'Safari PWA', note: 'Pantalla completa desde inicio' },
  { os: 'Windows', format: 'Web / App', note: 'Ventana independiente' },
  { os: 'macOS', format: 'Web / Dock', note: 'Añádela al Dock o Chrome' },
];

export function FinalCtaFooter({
  onPendingDownload,
  onCopyCreatorCode,
}: FinalCtaFooterProps) {
  const prefersReduced = useReducedMotion();
  const androidCfg = SITE_CONFIG.downloads.androidApk;
  const iosCfg = SITE_CONFIG.downloads.iosPwa;
  const androidReady = isValidUrl(androidCfg.url);
  const iosReady = isValidUrl(iosCfg.url);

  const revealProps = {
    initial: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 },
    whileInView: prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5, ease: MOTION_EASE },
  };

  return (
    <>
      {/* ====================================================================
          CTA FINAL: CENTRO DE DESCARGAS Y COMPATIBILIDAD
          ==================================================================== */}
      <section id="descargas" className="border-t border-white/[0.06] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            {...revealProps}
            className="rounded-2xl border border-white/[0.08] bg-[#111115] p-6 sm:p-10 md:p-12"
          >
            <div className="mx-auto max-w-2xl text-center">
              <Badge dotColor="#C084FC" tone="accent" className="mb-5">
                Descargas · Gratis y sin anuncios
              </Badge>
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#FAFAFA] md:text-5xl">
                Elige tu plataforma.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1B3] md:text-lg">
                Lleva los 29 temazos, letras y lore de{' '}
                <strong className="font-medium text-[#FAFAFA]">
                  {SITE_CONFIG.community.streamerHandle}
                </strong>{' '}
                en Android, iPhone, iPad, Windows y Mac.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Tarjeta Android APK */}
              <article className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D0D11] p-6 transition-colors hover:border-[#C084FC]/30">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141419] text-[#C084FC]">
                      <Smartphone className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <Badge
                      tone={androidReady ? 'ready' : 'accent'}
                      dotColor={androidReady ? '#00E5FF' : '#C084FC'}
                    >
                      {androidReady ? androidCfg.badgeReady : androidCfg.badgePending}
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                    Android (APK)
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1B3]">
                    {androidCfg.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                    {ANDROID_PERKS.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 text-sm text-[#A1A1B3]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C084FC]"
                          strokeWidth={1.5}
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <ButtonLink
                    href={androidReady ? androidCfg.url : '#funciones'}
                    target={androidReady ? '_blank' : undefined}
                    rel={androidReady ? 'noopener noreferrer' : undefined}
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      if (!androidReady) {
                        onPendingDownload('android', androidCfg.noticePending);
                      }
                    }}
                  >
                    <Download className="h-4 w-4" strokeWidth={1.5} />
                    {androidReady ? androidCfg.ctaReady : androidCfg.ctaPending}
                  </ButtonLink>
                  <span className="text-center font-mono text-[11px] text-[#727285]">
                    {androidCfg.meta}
                  </span>
                </div>
              </article>

              {/* Tarjeta iOS y Escritorio PWA */}
              <article className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D0D11] p-6 transition-colors hover:border-[#00E5FF]/30">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-[#141419] text-[#00E5FF]">
                      <Monitor className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <Badge
                      tone={iosReady ? 'ready' : 'default'}
                      dotColor={iosReady ? '#00E5FF' : '#A1A1B3'}
                    >
                      {iosReady ? iosCfg.badgeReady : iosCfg.badgePending}
                    </Badge>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                    iOS y Escritorio (PWA)
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1B3]">
                    {iosCfg.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-5">
                    {IOS_PWA_PERKS.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 text-sm text-[#A1A1B3]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]"
                          strokeWidth={1.5}
                        />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <ButtonLink
                    href={iosReady ? iosCfg.url : '#funciones'}
                    target={iosReady ? '_blank' : undefined}
                    rel={iosReady ? 'noopener noreferrer' : undefined}
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      if (!iosReady) {
                        onPendingDownload('ios', iosCfg.noticePending);
                      }
                    }}
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    {iosReady ? iosCfg.ctaReady : iosCfg.ctaPending}
                  </ButtonLink>
                  <span className="text-center font-mono text-[11px] text-[#727285]">
                    {iosCfg.meta}
                  </span>
                </div>
              </article>
            </div>

            {/* Matriz rápida de compatibilidad */}
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {COMPAT_ITEMS.map((item) => (
                <div
                  key={item.os}
                  className="rounded-xl border border-white/[0.06] bg-[#09090B]/70 px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#FAFAFA]">{item.os}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#C084FC]">
                      {item.format}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#727285]">{item.note}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          FOOTER MINIMALISTA EN COLUMNAS
          ==================================================================== */}
      <footer className="border-t border-white/[0.08] bg-[#09090B] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* Columna 1: Identidad */}
            <div className="lg:col-span-4">
              <a href="#inicio" className="inline-flex items-center gap-2.5">
                <img
                  src="./assets/branding/arixumusic-logo-oscuro.webp"
                  alt="Logo de ArixuMusic"
                  className="h-8 w-8 rounded-full border border-white/[0.10]"
                  width={32}
                  height={32}
                />
                <span className="text-sm font-semibold tracking-tight text-[#FAFAFA]">
                  ArixuMusic
                </span>
              </a>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#727285]">
                {SITE_CONFIG.tagline}. Gratis, sin registro y 100% local en tu dispositivo.
              </p>

              <button
                type="button"
                onClick={onCopyCreatorCode}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111115] px-3 py-1.5 font-mono text-xs text-[#A1A1B3] transition-colors hover:border-[#C084FC]/40 hover:text-[#FAFAFA] cursor-pointer"
              >
                <span>Código Epic:</span>
                <strong className="text-[#FAFAFA]">{SITE_CONFIG.community.creatorCode}</strong>
                <Copy className="h-3 w-3 text-[#C084FC]" strokeWidth={1.5} />
              </button>
            </div>

            {/* Columna 2: Navegación */}
            <div className="lg:col-span-2">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#FAFAFA]">
                Producto
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#727285]">
                <li>
                  <a href="#inicio" className="transition-colors hover:text-[#FAFAFA]">
                    Inicio
                  </a>
                </li>
                <li>
                  <a href="#funciones" className="transition-colors hover:text-[#FAFAFA]">
                    Funciones
                  </a>
                </li>
                <li>
                  <a href="#showcase" className="transition-colors hover:text-[#FAFAFA]">
                    Pantallas reales
                  </a>
                </li>
                <li>
                  <a href="#descargas" className="transition-colors hover:text-[#FAFAFA]">
                    Descargas
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 3: Catálogo */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#FAFAFA]">
                Catálogo
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#727285]">
                <li>
                  <a href="#catalogo" className="transition-colors hover:text-[#FAFAFA]">
                    Operación Temazo · 13 pistas
                  </a>
                </li>
                <li>
                  <a href="#catalogo" className="transition-colors hover:text-[#FAFAFA]">
                    Batalla de Arixulitos · 11 pistas
                  </a>
                </li>
                <li>
                  <a href="#catalogo" className="transition-colors hover:text-[#FAFAFA]">
                    Cumpleaños de Arixu · 5 pistas
                  </a>
                </li>
                <li>
                  <a href="#catalogo" className="transition-colors hover:text-[#FAFAFA]">
                    Esenciales de ArixuMusic
                  </a>
                </li>
              </ul>
            </div>

            {/* Columna 4: Comunidad ImArixu */}
            <div className="lg:col-span-3">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#FAFAFA]">
                Comunidad ImArixu
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm text-[#727285]">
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
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#FAFAFA]"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-60" strokeWidth={1.5} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Línea legal y créditos */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#727285] md:flex-row md:items-center">
            <p className="max-w-2xl leading-relaxed">
              <strong className="font-medium text-[#A1A1B3]">Aviso legal:</strong> Proyecto
              comunitario sin fines comerciales para la comunidad de ImArixu. La autoría de cada
              canción y letra pertenece a sus creadores acreditados.
            </p>
            <p className="shrink-0">
              Hecho por{' '}
              <a
                href={SITE_CONFIG.community.developerGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#C084FC] hover:underline"
              >
                {SITE_CONFIG.community.developerName} ({SITE_CONFIG.community.developerHandle})
              </a>{' '}
              · Para{' '}
              <a
                href={SITE_CONFIG.community.links.twitch}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#FAFAFA] hover:underline"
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
