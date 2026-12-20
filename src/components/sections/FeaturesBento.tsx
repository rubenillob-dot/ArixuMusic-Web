import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Disc3,
  Laptop,
  Lock,
  Palette,
  Pause,
  Play,
  Radio,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { APP_VIBE_THEMES, INSTALL_GUIDES, SHOWCASE_TRACKS } from '@/data/catalog';
import { SITE_CONFIG } from '@/config/siteConfig';
import { cn, MOTION_EASE } from '@/lib/utils';

interface FeaturesBentoProps {
  onCopyCreatorCode: () => void;
}

const LYRIC_PREVIEW_LINES = [
  'Feliz cumple, Ari, disfruta quién eres.',
  'Mira lo que has construido, y abraza lo que tienes.',
  'Cumpliendo tus metas, sumando otro año,',
  'hagas lo que hagas... jamás te soltamos.',
];

export function FeaturesBento({ onCopyCreatorCode }: FeaturesBentoProps) {
  const prefersReduced = useReducedMotion();

  // Micro-interacción 1: Portada vs Vinilo
  const [vinylMode, setVinylMode] = useState(true);
  const [miniPlaying, setMiniPlaying] = useState(true);
  const [miniTrackIdx, setMiniTrackIdx] = useState(0);

  // Micro-interacción 2: Verso activo de letras sincronizadas
  const [activeLine, setActiveLine] = useState(1);

  // Micro-interacción 3: 5 Temas y Vibes
  const [vibeIndex, setVibeIndex] = useState(0);

  // Micro-interacción 4: Selector multiplataforma
  const [platformId, setPlatformId] = useState<'android' | 'ios' | 'desktop'>('android');

  // Micro-interacción 5: Sello Arixu favoritos locales
  const [sealedFav, setSealedFav] = useState(true);

  // Micro-interacción 6: Copiado código ARIXU
  const [copiedCode, setCopiedCode] = useState(false);

  const miniTrack = SHOWCASE_TRACKS[miniTrackIdx];
  const activeVibe = APP_VIBE_THEMES[vibeIndex];
  const activePlatform =
    INSTALL_GUIDES.find((g) => g.id === platformId) ?? INSTALL_GUIDES[0];

  const handleCopy = () => {
    onCopyCreatorCode();
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 2200);
  };

  const revealProps = {
    initial: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 },
    whileInView: prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.5, ease: MOTION_EASE },
  };

  return (
    <section id="funciones" className="border-t border-white/[0.06] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div {...revealProps} className="max-w-2xl">
          <Badge dotColor="#C084FC" className="mb-5">
            Experiencia diseñada al detalle
          </Badge>
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#FAFAFA] md:text-5xl">
            Cada detalle pensado para escuchar la música del canal.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A1A1B3] md:text-lg">
            Prueba en directo los micro-componentes reales de ArixuMusic: modo vinilo, letras
            sincronizadas, temas instantáneos y sincronización multiplataforma.
          </p>
        </motion.div>

        {/* Bento Grid asimétrico (6 tarjetas, 0 huecos huérfanos en md y lg) */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* TARJETA 1 (Ancha): Reproductor editorial + Modo Vinilo */}
          <motion.article
            {...revealProps}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 md:col-span-2 lg:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-md">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#C084FC]">
                  <Disc3 className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Reproductor · Dos vistas
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                  Vista Portada y Modo Vinilo giratorio
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1B3]">
                  Cambia de modo sin cortar la reproducción. Disco giratorio con arco de progreso y
                  portadas oficiales en alta resolución.
                </p>
              </div>

              <div className="inline-flex rounded-full border border-white/[0.08] bg-[#09090B] p-1">
                <button
                  type="button"
                  onClick={() => setVinylMode(false)}
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer',
                    !vinylMode ? 'bg-[#1A1A22] text-[#FAFAFA]' : 'text-[#727285] hover:text-[#A1A1B3]'
                  )}
                >
                  Portada
                </button>
                <button
                  type="button"
                  onClick={() => setVinylMode(true)}
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer',
                    vinylMode ? 'bg-[#1A1A22] text-[#FAFAFA]' : 'text-[#727285] hover:text-[#A1A1B3]'
                  )}
                >
                  Vinilo
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center justify-between gap-5 rounded-xl border border-white/[0.08] bg-[#0D0D11] p-5 sm:flex-row">
              <div className="flex items-center gap-4">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <AnimatePresence mode="wait">
                    {vinylMode ? (
                      <motion.div
                        key="vinyl-view"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        className={cn(
                          'animate-vinyl flex h-24 w-24 items-center justify-center rounded-full border border-white/[0.14] bg-[#09090B]',
                          !miniPlaying && 'animate-vinyl-paused'
                        )}
                        style={{
                          backgroundImage:
                            'repeating-radial-gradient(circle at center, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 5px)',
                        }}
                      >
                        <img
                          src={miniTrack.cover}
                          alt={miniTrack.title}
                          className="h-11 w-11 rounded-full border border-white/20 object-cover"
                        />
                      </motion.div>
                    ) : (
                      <motion.img
                        key="cover-view"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                        src={miniTrack.cover}
                        alt={miniTrack.title}
                        className="h-24 w-24 rounded-xl border border-white/[0.12] object-cover"
                      />
                    )}
                  </AnimatePresence>
                </div>

                <div>
                  <span
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#A1A1B3]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: miniTrack.accent }}
                    />
                    {miniTrack.eraName}
                  </span>
                  <div className="mt-0.5 text-base font-semibold text-[#FAFAFA]">
                    {miniTrack.title}
                  </div>
                  <div className="text-xs text-[#727285]">
                    {miniTrack.author} · {miniTrack.duration}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {SHOWCASE_TRACKS.slice(0, 3).map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMiniTrackIdx(i)}
                    aria-label={`Seleccionar ${t.title}`}
                    className={cn(
                      'h-8 w-8 overflow-hidden rounded-lg border transition-opacity cursor-pointer',
                      miniTrackIdx === i
                        ? 'border-[#C084FC] opacity-100'
                        : 'border-white/[0.08] opacity-55 hover:opacity-90'
                    )}
                  >
                    <img src={t.cover} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setMiniPlaying((p) => !p)}
                  aria-label={miniPlaying ? 'Pausar vinilo' : 'Reproducir vinilo'}
                  className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#C084FC] text-[#130820] transition-colors hover:bg-[#D0A1FF] cursor-pointer"
                >
                  {miniPlaying ? (
                    <Pause className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                  ) : (
                    <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" strokeWidth={1.5} />
                  )}
                </button>
              </div>
            </div>
          </motion.article>

          {/* TARJETA 2 (Compacta): Letras sincronizadas y Lore */}
          <motion.article
            {...revealProps}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 md:col-span-1 lg:col-span-1"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#00E5FF]">
                <Radio className="h-3.5 w-3.5" strokeWidth={1.5} />
                Letras + Lore
              </div>
              <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                Verso activo al ritmo
              </h3>
              <p className="mt-1 text-sm text-[#A1A1B3]">
                Pulsa cualquier verso para simular el seguimiento sincronizado.
              </p>
            </div>

            <div className="mt-5 space-y-1.5 rounded-xl border border-white/[0.08] bg-[#0D0D11] p-3.5">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#727285]">
                <span>Aquí Seguimos, Ari</span>
                <span className="text-[#00E5FF]">Estribillo</span>
              </div>
              {LYRIC_PREVIEW_LINES.map((line, i) => {
                const isActive = i === activeLine;
                return (
                  <button
                    key={line}
                    type="button"
                    onClick={() => setActiveLine(i)}
                    className={cn(
                      'block w-full rounded-lg px-2.5 py-1.5 text-left text-xs leading-snug transition-colors cursor-pointer',
                      isActive
                        ? 'bg-white/[0.06] font-medium text-[#FAFAFA]'
                        : 'text-[#727285] hover:text-[#A1A1B3]'
                    )}
                  >
                    {line}
                  </button>
                );
              })}
            </div>
          </motion.article>

          {/* TARJETA 3 (Compacta): 5 Temas y Vibes */}
          <motion.article
            {...revealProps}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 md:col-span-1 lg:col-span-1"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#C084FC]">
                <Palette className="h-3.5 w-3.5" strokeWidth={1.5} />
                Personalización
              </div>
              <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                5 Temas y Vibes al instante
              </h3>
              <p className="mt-1 text-sm text-[#A1A1B3]">
                Adapta los acentos de la interfaz y la tipografía sin reiniciar la app.
              </p>
            </div>

            <div className="mt-5 space-y-3">
              <div
                className="rounded-xl border p-3.5 transition-colors duration-300"
                style={{
                  borderColor: `${activeVibe.accent}44`,
                  backgroundColor: activeVibe.surfaceTint,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#FAFAFA]">{activeVibe.name}</span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: activeVibe.accent }}
                  />
                </div>
                <p className="mt-1 text-xs text-[#A1A1B3]">{activeVibe.description}</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.10]">
                  <div
                    className="h-full w-2/3 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: activeVibe.accent }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {APP_VIBE_THEMES.map((vibe, idx) => (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => setVibeIndex(idx)}
                    aria-pressed={idx === vibeIndex}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer',
                      idx === vibeIndex
                        ? 'border-white/[0.18] bg-[#1A1A22] text-[#FAFAFA]'
                        : 'border-white/[0.08] bg-[#0D0D11] text-[#727285] hover:text-[#A1A1B3]'
                    )}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: vibe.accent }}
                    />
                    {vibe.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.article>

          {/* TARJETA 4 (Ancha): Multiplataforma Android, iOS, Windows y Mac */}
          <motion.article
            {...revealProps}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 md:col-span-2 lg:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-md">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A1B3]">
                  <Laptop className="h-3.5 w-3.5 text-[#C084FC]" strokeWidth={1.5} />
                  Multiplataforma
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                  Móvil y escritorio, listos en un minuto
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1B3]">
                  App nativa en Android y Web App (PWA) instalable en iPhone, iPad, Windows y Mac
                  con el mismo catálogo de 29 temazos.
                </p>
              </div>

              <div className="inline-flex rounded-full border border-white/[0.08] bg-[#09090B] p-1">
                {INSTALL_GUIDES.map((guide) => (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => setPlatformId(guide.id)}
                    className={cn(
                      'rounded-full px-3 py-1 text-xs font-medium transition-colors cursor-pointer',
                      platformId === guide.id
                        ? 'bg-[#1A1A22] text-[#FAFAFA]'
                        : 'text-[#727285] hover:text-[#A1A1B3]'
                    )}
                  >
                    {guide.label}
                  </button>
                ))}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePlatform.id}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
                className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {activePlatform.steps.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-xl border border-white/[0.08] bg-[#0D0D11] p-4"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#727285]">
                      <span className="text-[#C084FC]">{step.number}</span>
                      <span>{activePlatform.badge}</span>
                    </div>
                    <h4 className="mt-2.5 text-sm font-semibold text-[#FAFAFA]">{step.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#A1A1B3]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.article>

          {/* TARJETA 5 (Compacta): Sello Arixu & Privacidad 100% Local */}
          <motion.article
            {...revealProps}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 md:col-span-1 lg:col-span-1"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#FF4D8D]">
                <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
                Privacidad local
              </div>
              <h3 className="mt-2 text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                Sello Arixu y cero rastreo
              </h3>
              <p className="mt-1 text-sm text-[#A1A1B3]">
                Tus favoritos e historial se guardan únicamente en tu dispositivo. Sin cuentas ni
                anuncios.
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.08] bg-[#0D0D11] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSealedFav((f) => !f)}
                    aria-pressed={sealedFav}
                    aria-label="Alternar favorito con el sello Arixu"
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-xl border transition-colors cursor-pointer',
                      sealedFav
                        ? 'border-[#C084FC]/40 bg-[#C084FC]/12'
                        : 'border-white/[0.08] bg-[#141419]'
                    )}
                  >
                    <img
                      src="./assets/branding/arixu-mascot-cutout.png"
                      alt="Mascota Arixu"
                      className={cn(
                        'h-8 w-8 object-contain transition-opacity',
                        sealedFav ? 'opacity-100' : 'opacity-40 grayscale'
                      )}
                    />
                  </button>
                  <div>
                    <div className="text-sm font-semibold text-[#FAFAFA]">Tus Favoritos</div>
                    <div className="font-mono text-xs text-[#A1A1B3]">
                      {sealedFav ? '7 temazos locales' : '6 temazos locales'}
                    </div>
                  </div>
                </div>
                <Smartphone className="h-4 w-4 text-[#727285]" strokeWidth={1.5} />
              </div>

              <div className="mt-3.5 grid grid-cols-3 gap-1.5 border-t border-white/[0.08] pt-3 text-center font-mono text-[10px] text-[#727285]">
                <div className="rounded-lg bg-[#141419] py-1.5 text-[#FAFAFA]">0 anuncios</div>
                <div className="rounded-lg bg-[#141419] py-1.5 text-[#FAFAFA]">0 cuentas</div>
                <div className="rounded-lg bg-[#141419] py-1.5 text-[#FAFAFA]">100% local</div>
              </div>
            </div>
          </motion.article>

          {/* TARJETA 6 (Ancha en desktop, compacta en tablet): Comunidad ImArixu & Código ARIXU */}
          <motion.article
            {...revealProps}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 md:col-span-1 lg:col-span-2"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-md">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9146FF]">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Comunidad · {SITE_CONFIG.community.communityName}
                </div>
                <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                  Hecha por y para la comunidad de {SITE_CONFIG.community.streamerHandle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1B3]">
                  Conecta con los directos en Twitch, el Discord oficial y apoya el canal en la
                  tienda de Fortnite o Epic Games.
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    { label: 'Twitch', url: SITE_CONFIG.community.links.twitch },
                    { label: 'Discord', url: SITE_CONFIG.community.links.discord },
                    { label: 'YouTube', url: SITE_CONFIG.community.links.youtube },
                    { label: 'Solo.to', url: SITE_CONFIG.community.links.soloto },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#141419] px-3 py-1.5 text-xs text-[#A1A1B3] transition-colors hover:border-white/[0.16] hover:text-[#FAFAFA]"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Módulo interactivo Código de creador ARIXU */}
              <div className="flex shrink-0 flex-col justify-between rounded-xl border border-white/[0.08] bg-[#0D0D11] p-4 lg:w-64">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#727285]">
                  Código Fortnite / Epic
                </span>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <span className="font-mono text-2xl font-semibold tracking-[0.12em] text-[#FAFAFA]">
                    {SITE_CONFIG.community.creatorCode}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={cn(
                      'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-colors cursor-pointer',
                      copiedCode
                        ? 'bg-[#00E5FF]/15 text-[#82F3FF] border border-[#00E5FF]/35'
                        : 'bg-[#C084FC] text-[#130820] hover:bg-[#D0A1FF]'
                    )}
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                        Copiar
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 text-[11px] leading-relaxed text-[#727285]">
                  Proyecto comunitario sin fines comerciales acreditando siempre a cada autor.
                </p>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
