import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, ListMusic, X } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import {
  APP_SCREENSHOTS,
  ERAS_DATA,
  PLAYLISTS_DATA,
  SHOWCASE_TRACKS,
  type EraId,
  type ScreenshotCategory,
  type ScreenshotItem,
} from '@/data/catalog';
import { cn, MOTION_EASE } from '@/lib/utils';

type ScreenFilter = 'all' | ScreenshotCategory;
type EraFilter = 'all' | EraId;

const SCREEN_FILTERS: { id: ScreenFilter; label: string }[] = [
  { id: 'all', label: 'Todas (9)' },
  { id: 'reproductor', label: 'Reproductor' },
  { id: 'descubrir', label: 'Descubrir' },
  { id: 'personalizacion', label: 'Personalización' },
];

const ERA_FILTERS: { id: EraFilter; label: string; dot?: string }[] = [
  { id: 'all', label: 'Todas las Eras' },
  { id: 'era-operacion-temazo', label: 'Operación Temazo', dot: '#FF4D8D' },
  { id: 'era-batalla-arixulitos', label: 'Batalla de Arixulitos', dot: '#7C4DFF' },
  { id: 'era-cumpleanos-arixu', label: 'Cumpleaños de Arixu', dot: '#00E5FF' },
];

export function InteractiveShowcase() {
  const prefersReduced = useReducedMotion();
  const [screenFilter, setScreenFilter] = useState<ScreenFilter>('all');
  const [lightboxShot, setLightboxShot] = useState<ScreenshotItem | null>(null);

  const [eraFilter, setEraFilter] = useState<EraFilter>('all');
  const [expandedTrackId, setExpandedTrackId] = useState<string | null>(SHOWCASE_TRACKS[0].id);

  const filteredShots =
    screenFilter === 'all'
      ? APP_SCREENSHOTS
      : APP_SCREENSHOTS.filter((shot) => shot.category === screenFilter);

  const filteredEras =
    eraFilter === 'all' ? ERAS_DATA : ERAS_DATA.filter((era) => era.id === eraFilter);

  const filteredTracks =
    eraFilter === 'all'
      ? SHOWCASE_TRACKS
      : SHOWCASE_TRACKS.filter((track) => track.eraId === eraFilter);

  const filteredPlaylists =
    eraFilter === 'all'
      ? PLAYLISTS_DATA
      : PLAYLISTS_DATA.filter((pl) => pl.eraId === eraFilter || pl.eraId === 'all');

  // Navegación por teclado en el lightbox
  useEffect(() => {
    if (!lightboxShot) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxShot(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredShots.findIndex((s) => s.id === lightboxShot.id);
        if (idx >= 0) {
          setLightboxShot(filteredShots[(idx + 1) % filteredShots.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredShots.findIndex((s) => s.id === lightboxShot.id);
        if (idx >= 0) {
          setLightboxShot(
            filteredShots[(idx - 1 + filteredShots.length) % filteredShots.length]
          );
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxShot, filteredShots]);

  const navigateLightbox = (dir: -1 | 1) => {
    if (!lightboxShot) return;
    const idx = filteredShots.findIndex((s) => s.id === lightboxShot.id);
    if (idx < 0) return;
    setLightboxShot(filteredShots[(idx + dir + filteredShots.length) % filteredShots.length]);
  };

  return (
    <>
      {/* ====================================================================
          BLOQUE A: GALERÍA FILTRABLE DE CAPTURAS REALES DE LA APP
          ==================================================================== */}
      <section id="showcase" className="border-t border-white/[0.06] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
              className="max-w-xl"
            >
              <Badge dotColor="#C084FC" className="mb-5">
                Capturas reales · Alta resolución
              </Badge>
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#FAFAFA] md:text-5xl">
                La app, al detalle.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1B3] md:text-lg">
                Filtra las pantallas reales de ArixuMusic o pulsa cualquiera para inspeccionarla en
                detalle.
              </p>
            </motion.div>

            {/* Filtros interactivos con indicador animado */}
            <div
              className="thin-scrollbar flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-[#111115] p-1"
              role="tablist"
              aria-label="Filtrar capturas de la aplicación"
            >
              {SCREEN_FILTERS.map((filter) => {
                const active = screenFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setScreenFilter(filter.id)}
                    className={cn(
                      'relative shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      active ? 'text-[#FAFAFA]' : 'text-[#727285] hover:text-[#A1A1B3]'
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="showcase-screen-filter"
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-full border border-white/[0.12] bg-[#1A1A22]"
                      />
                    ) : null}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid filtrable con transiciones fluidas */}
          <motion.div
            layout={!prefersReduced}
            className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredShots.map((shot) => (
                <motion.button
                  key={shot.id}
                  layout={!prefersReduced}
                  type="button"
                  onClick={() => setLightboxShot(shot)}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                  className="surface-card group flex flex-col overflow-hidden rounded-2xl p-4 text-left cursor-pointer"
                >
                  <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-[#0D0D11] p-4">
                    <div className="relative h-full overflow-hidden rounded-[22px] border border-white/[0.12] bg-[#09090B] shadow-2xl transition-transform duration-300 group-hover:-translate-y-1">
                      <img
                        src={shot.image}
                        alt={`Captura real de ArixuMusic: ${shot.title}`}
                        loading="lazy"
                        className="h-full w-auto object-contain"
                      />
                    </div>
                    <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.10] bg-[#09090B]/80 text-[#A1A1B3] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                      <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </span>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#727285]">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: shot.accent }}
                        />
                        {shot.tag}
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-[#FAFAFA]">{shot.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#A1A1B3]">{shot.caption}</p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          BLOQUE B: EXPLORADOR FILTRABLE DEL CATÁLOGO (3 ERAS Y 4 PLAYLISTS)
          ==================================================================== */}
      <section id="catalogo" className="border-t border-white/[0.06] bg-[#0D0D11]/55 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: MOTION_EASE }}
              className="max-w-xl"
            >
              <Badge dotColor="#FF4D8D" className="mb-5">
                Catálogo comunitario
              </Badge>
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#FAFAFA] md:text-5xl">
                29 canciones en 3 Eras.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A1A1B3] md:text-lg">
                Cada tema conserva su portada oficial, letra completa y créditos al miembro de la
                comunidad que lo creó.
              </p>
            </motion.div>

            {/* Filtro por Era */}
            <div
              className="thin-scrollbar flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-[#111115] p-1"
              role="tablist"
              aria-label="Filtrar catálogo por Era"
            >
              {ERA_FILTERS.map((filter) => {
                const active = eraFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setEraFilter(filter.id)}
                    className={cn(
                      'relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                      active ? 'text-[#FAFAFA]' : 'text-[#727285] hover:text-[#A1A1B3]'
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="catalog-era-filter"
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="absolute inset-0 rounded-full border border-white/[0.12] bg-[#1A1A22]"
                      />
                    ) : null}
                    {filter.dot ? (
                      <span
                        className="relative z-10 h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: filter.dot }}
                      />
                    ) : null}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tarjetas de las 3 Eras */}
          <motion.div
            layout={!prefersReduced}
            className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredEras.map((era) => (
                <motion.article
                  key={era.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  transition={{ duration: 0.3, ease: MOTION_EASE }}
                  className="surface-card flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#141419]">
                    <img
                      src={era.cover}
                      alt={`Portada oficial de ${era.name}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#09090B]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FAFAFA] backdrop-blur-md">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: era.accent }}
                      />
                      {era.tag}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#FAFAFA]">
                        {era.name}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1B3]">
                        {era.description}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 text-xs text-[#727285]">
                      <span>Destacada</span>
                      <span className="truncate pl-3 font-medium text-[#FAFAFA]">
                        {era.featuredTrack}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Pistas destacadas con despliegue de letra y lore + Playlists oficiales */}
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Lista de temazos filtrados */}
            <div className="surface-card rounded-2xl p-5 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#727285]">
                  Temazos destacados · Pulsa para ver letra y lore
                </span>
                <span className="font-mono text-[11px] text-[#A1A1B3]">
                  {filteredTracks.length} mostrados
                </span>
              </div>

              <div className="space-y-2">
                {filteredTracks.map((track) => {
                  const isOpen = expandedTrackId === track.id;
                  return (
                    <div
                      key={track.id}
                      className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0D0D11]"
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedTrackId(isOpen ? null : track.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center gap-3 p-3 text-left transition-colors hover:bg-[#141419] cursor-pointer"
                      >
                        <img
                          src={track.cover}
                          alt=""
                          className="h-11 w-11 shrink-0 rounded-lg border border-white/[0.08] object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: track.accent }}
                            />
                            <span className="truncate text-sm font-medium text-[#FAFAFA]">
                              {track.fullTitle ?? track.title}
                            </span>
                          </div>
                          <div className="truncate text-xs text-[#727285]">
                            {track.author} · {track.eraName}
                          </div>
                        </div>
                        <span className="font-mono text-xs text-[#727285]">{track.duration}</span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: MOTION_EASE }}
                            className="overflow-hidden border-t border-white/[0.08]"
                          >
                            <div className="space-y-2 bg-[#111115] p-3.5 text-xs">
                              <p className="text-[#A1A1B3]">{track.loreNote}</p>
                              <div className="rounded-lg border border-white/[0.06] bg-[#0D0D11] p-3">
                                <span
                                  className="font-mono text-[10px] uppercase tracking-wider"
                                  style={{ color: track.accent }}
                                >
                                  [{track.lyricsSections[0].tag}]
                                </span>
                                {track.lyricsSections[0].lines.map((line) => (
                                  <p key={line} className="mt-0.5 text-[#FAFAFA]/90">
                                    {line}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Playlists oficiales incluidas */}
            <div className="surface-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-5">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#727285]">
                    <ListMusic className="h-3.5 w-3.5 text-[#C084FC]" strokeWidth={1.5} />
                    4 Playlists incluidas
                  </span>
                  <span className="font-mono text-[11px] text-[#A1A1B3]">Desde el primer toque</span>
                </div>

                <div className="space-y-2.5">
                  {filteredPlaylists.map((pl) => (
                    <div
                      key={pl.id}
                      className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#0D0D11] p-3"
                    >
                      <img
                        src={pl.cover}
                        alt={`Portada de ${pl.title}`}
                        loading="lazy"
                        className="h-12 w-12 shrink-0 rounded-lg border border-white/[0.10] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium text-[#FAFAFA]">
                          {pl.title}
                        </div>
                        <div className="truncate text-xs text-[#727285]">{pl.subtitle}</div>
                      </div>
                      <span className="shrink-0 rounded-full border border-white/[0.08] bg-[#141419] px-2.5 py-1 font-mono text-[10px] text-[#A1A1B3]">
                        {pl.trackCount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-5 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-[#727285]">
                También puedes crear tus propias listas guardadas e historial de reproducción
                almacenados localmente en tu dispositivo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox minimalista y accesible para inspeccionar capturas */}
      <AnimatePresence>
        {lightboxShot ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxShot(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Vista ampliada de ${lightboxShot.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/88 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111115]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#727285]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: lightboxShot.accent }}
                    />
                    {lightboxShot.tag}
                  </div>
                  <h3 className="text-base font-semibold text-[#FAFAFA]">{lightboxShot.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxShot(null)}
                  aria-label="Cerrar vista ampliada"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#141419] text-[#FAFAFA] transition-colors hover:bg-[#1A1A22] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#09090B] p-6">
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Captura anterior"
                  className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.10] bg-[#141419]/90 text-[#FAFAFA] transition-colors hover:bg-[#1A1A22] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>

                <img
                  src={lightboxShot.image}
                  alt={lightboxShot.title}
                  className="max-h-[64vh] w-auto rounded-[24px] border border-white/[0.12] object-contain shadow-2xl"
                />

                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Siguiente captura"
                  className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.10] bg-[#141419]/90 text-[#FAFAFA] transition-colors hover:bg-[#1A1A22] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="border-t border-white/[0.08] px-5 py-3 text-center text-xs text-[#A1A1B3]">
                {lightboxShot.caption}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
