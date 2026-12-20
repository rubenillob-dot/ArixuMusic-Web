import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Disc3,
  FileText,
  Monitor,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Smartphone,
} from 'lucide-react';
import { PLAYLISTS_DATA, SHOWCASE_TRACKS } from '@/data/catalog';
import { cn, getDynamicGreeting, MOTION_EASE } from '@/lib/utils';

type StageView = 'player' | 'vinyl' | 'lyrics' | 'desktop';

const STAGE_TABS: { id: StageView; label: string; icon: typeof Smartphone }[] = [
  { id: 'player', label: 'Reproductor', icon: Smartphone },
  { id: 'vinyl', label: 'Modo Vinilo', icon: Disc3 },
  { id: 'lyrics', label: 'Letras y Lore', icon: FileText },
  { id: 'desktop', label: 'Escritorio PWA', icon: Monitor },
];

export function HeroStage() {
  const [activeView, setActiveView] = useState<StageView>('player');
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({
    'trk-ot-arixu-en-la-casa': true,
    'trk-ca-aqui-seguimos-ari-rubenillo': true,
  });
  const [progressOverride, setProgressOverride] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const track = SHOWCASE_TRACKS[trackIndex];
  const isFav = Boolean(favorites[track.id]);
  const currentProgress = progressOverride ?? track.progressPct;
  const greeting = getDynamicGreeting();

  const selectTrack = (index: number) => {
    setTrackIndex((index + SHOWCASE_TRACKS.length) % SHOWCASE_TRACKS.length);
    setProgressOverride(null);
  };

  const toggleFavorite = () => {
    setFavorites((prev) => ({ ...prev, [track.id]: !prev[track.id] }));
  };

  const handleProgressClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = Math.max(4, Math.min(98, ((event.clientX - rect.left) / rect.width) * 100));
    setProgressOverride(Math.round(ratio));
  };

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
      animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.14, ease: MOTION_EASE }}
      className="mx-auto mt-12 max-w-6xl overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115] sm:mt-16"
    >
      {/* Barra superior del contenedor protagonista */}
      <div className="flex flex-col gap-3 border-b border-white/[0.08] bg-[#0D0D11] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          </div>
          <span className="h-4 w-px bg-white/[0.08]" aria-hidden="true" />
          <div className="flex items-center gap-2 font-mono text-xs text-[#A1A1B3]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: track.accent }}
              aria-hidden="true"
            />
            <span className="truncate text-[#FAFAFA]">{track.title}</span>
            <span className="hidden text-[#727285] sm:inline">· {track.eraName}</span>
          </div>
        </div>

        {/* Selector de vistas interactivas */}
        <div
          className="thin-scrollbar flex items-center gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-[#09090B] p-1"
          role="tablist"
          aria-label="Vistas interactivas de ArixuMusic"
        >
          {STAGE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveView(tab.id)}
                className={cn(
                  'relative inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer',
                  active ? 'text-[#FAFAFA]' : 'text-[#727285] hover:text-[#A1A1B3]'
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="hero-stage-active-tab"
                    transition={{ duration: 0.28, ease: MOTION_EASE }}
                    className="absolute inset-0 rounded-full border border-white/[0.10] bg-[#1A1A22]"
                  />
                ) : null}
                <Icon className="relative z-10 h-3.5 w-3.5" strokeWidth={1.5} />
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cuerpo principal: Escenario visual + Cola lateral interactiva */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Escenario interactivo (8 columnas) */}
        <div className="relative flex min-h-[430px] flex-col justify-between p-5 sm:p-8 lg:col-span-8 lg:border-r lg:border-white/[0.08]">
          {/* Tinte ambiental sutil derivado de la Era activa */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60 transition-colors duration-500"
            style={{
              background: `radial-gradient(60% 55% at 24% 12%, ${track.accent}14 0%, transparent 72%)`,
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex-1">
            <AnimatePresence mode="wait">
              {activeView === 'player' ? (
                <motion.div
                  key={`player-${track.id}`}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                  className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 sm:gap-8"
                >
                  {/* Portada real */}
                  <div className="sm:col-span-5">
                    <div className="relative mx-auto aspect-square max-w-[260px] overflow-hidden rounded-2xl border border-white/[0.10] bg-[#141419]">
                      <img
                        src={track.cover}
                        alt={`Portada de ${track.title}`}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#09090B]/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#FAFAFA] backdrop-blur-md">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: track.accent }}
                        />
                        {track.eraName}
                      </div>
                    </div>
                  </div>

                  {/* Controles y metadatos */}
                  <div className="flex flex-col justify-between sm:col-span-7">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#727285]">
                        Reproduciendo ahora · Vista Portada
                      </span>
                      <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA] sm:text-3xl">
                        {track.fullTitle ?? track.title}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[#A1A1B3]">{track.author}</p>
                      <p className="mt-3 rounded-xl border border-white/[0.08] bg-[#141419]/90 px-3.5 py-2.5 text-xs leading-relaxed text-[#A1A1B3]">
                        {track.loreNote}
                      </p>
                    </div>

                    {/* Progreso interactivo */}
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={handleProgressClick}
                        aria-label="Ajustar posición de la pista"
                        className="group relative flex h-5 w-full items-center cursor-pointer"
                      >
                        <span className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                          <span
                            className="block h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${currentProgress}%`,
                              backgroundColor: track.accent,
                            }}
                          />
                        </span>
                      </button>
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#727285]">
                        <span>{track.currentTime}</span>
                        <span>{track.duration}</span>
                      </div>
                    </div>

                    {/* Botonera fiel a la app */}
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={toggleFavorite}
                        aria-pressed={isFav}
                        aria-label="Marcar como favorito con sello Arixu"
                        className={cn(
                          'inline-flex h-10 items-center gap-2 rounded-full border px-3 text-xs font-medium transition-colors cursor-pointer',
                          isFav
                            ? 'border-[#C084FC]/40 bg-[#C084FC]/12 text-[#FAFAFA]'
                            : 'border-white/[0.08] bg-[#141419] text-[#A1A1B3] hover:border-white/[0.16]'
                        )}
                      >
                        <img
                          src="./assets/branding/arixu-mascot-cutout.png"
                          alt=""
                          className={cn(
                            'h-5 w-5 object-contain transition-opacity',
                            isFav ? 'opacity-100' : 'opacity-45 grayscale'
                          )}
                        />
                        <span>{isFav ? 'Favorito' : 'Guardar'}</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => selectTrack(trackIndex - 1)}
                          aria-label="Canción anterior"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#141419] text-[#FAFAFA] transition-colors hover:border-white/[0.16] hover:bg-[#1A1A22] cursor-pointer"
                        >
                          <SkipBack className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#C084FC] text-[#130820] transition-colors hover:bg-[#D0A1FF] cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="h-4 w-4 fill-current" strokeWidth={1.5} />
                          ) : (
                            <Play className="h-4 w-4 translate-x-0.5 fill-current" strokeWidth={1.5} />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => selectTrack(trackIndex + 1)}
                          aria-label="Siguiente canción"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] bg-[#141419] text-[#FAFAFA] transition-colors hover:border-white/[0.16] hover:bg-[#1A1A22] cursor-pointer"
                        >
                          <SkipForward className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveView('lyrics')}
                        className="hidden rounded-full border border-white/[0.08] bg-[#141419] px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A1B3] transition-colors hover:border-white/[0.16] hover:text-[#FAFAFA] sm:inline-flex cursor-pointer"
                      >
                        Lyrics
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : null}

              {activeView === 'vinyl' ? (
                <motion.div
                  key={`vinyl-${track.id}`}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                  className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 sm:gap-8"
                >
                  <div className="flex justify-center sm:col-span-6">
                    <div className="relative flex h-60 w-60 items-center justify-center sm:h-64 sm:w-64">
                      {/* Disco de vinilo giratorio */}
                      <div
                        className={cn(
                          'animate-vinyl relative flex h-full w-full items-center justify-center rounded-full border border-white/[0.12] bg-[#0B0B0F] shadow-2xl',
                          !isPlaying && 'animate-vinyl-paused'
                        )}
                        style={{
                          backgroundImage:
                            'repeating-radial-gradient(circle at center, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 7px)',
                        }}
                      >
                        <div className="h-28 w-28 overflow-hidden rounded-full border-2 border-white/[0.18] bg-[#141419]">
                          <img
                            src={track.cover}
                            alt={`Etiqueta de vinilo de ${track.title}`}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="absolute h-3.5 w-3.5 rounded-full border border-white/25 bg-[#09090B]" />
                      </div>
                      {/* Sello Arixu */}
                      <div className="absolute -bottom-1 right-2 flex items-center gap-1.5 rounded-full border border-white/[0.10] bg-[#141419]/95 px-2.5 py-1 text-[11px] font-medium text-[#FAFAFA]">
                        <img
                          src="./assets/branding/arixu-mascot-cutout.png"
                          alt=""
                          className="h-4 w-4 object-contain"
                        />
                        <span>Sello Arixu</span>
                      </div>
                    </div>
                  </div>

                  <div className="sm:col-span-6">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#C084FC]">
                      Modo Vinilo · Vista inmersiva
                    </span>
                    <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#FAFAFA]">
                      {track.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#A1A1B3]">
                      {track.author} · {track.eraName}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#A1A1B3]">
                      Alterna entre portada editorial y disco giratorio en un toque. El ritmo visual
                      sigue el estado real de reproducción.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setIsPlaying((p) => !p)}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-[#C084FC] px-4 text-xs font-medium text-[#130820] transition-colors hover:bg-[#D0A1FF] cursor-pointer"
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                            Pausar giro
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} />
                            Reanudar giro
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => selectTrack(trackIndex + 1)}
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#141419] px-4 text-xs text-[#FAFAFA] transition-colors hover:border-white/[0.16] hover:bg-[#1A1A22] cursor-pointer"
                      >
                        Siguiente tema
                        <SkipForward className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : null}

              {activeView === 'lyrics' ? (
                <motion.div
                  key={`lyrics-${track.id}`}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                  className="flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={track.cover}
                        alt=""
                        className="h-11 w-11 shrink-0 rounded-xl border border-white/[0.10] object-cover"
                      />
                      <div className="min-w-0">
                        <h2 className="truncate text-base font-semibold text-[#FAFAFA]">
                          {track.fullTitle ?? track.title}
                        </h2>
                        <p className="truncate font-mono text-[11px] text-[#727285]">
                          {track.credits}
                        </p>
                      </div>
                    </div>
                    <span
                      className="hidden shrink-0 rounded-full border border-white/[0.08] bg-[#141419] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#A1A1B3] sm:inline-flex"
                    >
                      Sincronizada
                    </span>
                  </div>

                  <div className="thin-scrollbar grid max-h-[270px] gap-4 overflow-y-auto pr-1 sm:grid-cols-2">
                    <div className="space-y-4">
                      {track.lyricsSections.map((sec, idx) => (
                        <div key={sec.tag} className="space-y-1">
                          <span
                            className="inline-block font-mono text-[10px] font-medium uppercase tracking-wider"
                            style={{ color: idx === 1 ? track.accent : '#727285' }}
                          >
                            [{sec.tag}]
                          </span>
                          {sec.lines.map((line, lineIdx) => (
                            <p
                              key={line}
                              className={cn(
                                'text-sm leading-relaxed',
                                idx === 1 && lineIdx < 2
                                  ? 'font-medium text-[#FAFAFA]'
                                  : 'text-[#A1A1B3]'
                              )}
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#141419] p-4">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#C084FC]">
                          Lore de la comunidad
                        </span>
                        <p className="mt-2 text-sm leading-relaxed text-[#FAFAFA]">
                          {track.loreNote}
                        </p>
                      </div>
                      <div className="border-t border-white/[0.08] pt-3 font-mono text-[11px] text-[#727285]">
                        Era: <span className="text-[#FAFAFA]">{track.eraName}</span> · Duración{' '}
                        <span className="text-[#FAFAFA]">{track.duration}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : null}

              {activeView === 'desktop' ? (
                <motion.div
                  key={`desktop-${track.id}`}
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: MOTION_EASE }}
                  className="grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#0D0D11] p-4 sm:grid-cols-12"
                >
                  {/* Sidebar PWA */}
                  <aside className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-4 sm:col-span-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <img
                          src="./assets/branding/arixumusic-logo-oscuro.webp"
                          alt=""
                          className="h-6 w-6 rounded-full"
                        />
                        <span className="text-xs font-semibold text-[#FAFAFA]">
                          {greeting} · PWA
                        </span>
                      </div>
                      <div className="mt-3 space-y-1 text-xs">
                        {['Inicio', 'Explorar', 'Biblioteca', 'Acerca de ImArixu'].map((item, i) => (
                          <div
                            key={item}
                            className={cn(
                              'rounded-lg px-2.5 py-1.5',
                              i === 0
                                ? 'bg-[#1A1A22] font-medium text-[#FAFAFA]'
                                : 'text-[#727285]'
                            )}
                          >
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5 border-t border-white/[0.08] pt-3">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#727285]">
                        Playlists oficiales
                      </span>
                      {PLAYLISTS_DATA.slice(0, 3).map((pl) => (
                        <div key={pl.id} className="flex items-center gap-2 text-xs text-[#A1A1B3]">
                          <img
                            src={pl.cover}
                            alt=""
                            className="h-5 w-5 rounded object-cover"
                          />
                          <span className="truncate">{pl.title}</span>
                        </div>
                      ))}
                    </div>
                  </aside>

                  {/* Panel principal escritorio */}
                  <div className="flex flex-col justify-between gap-4 sm:col-span-8">
                    <div className="flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#141419] p-3.5">
                      <img
                        src={track.cover}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-xl border border-white/[0.10] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#C084FC]">
                          Windows · macOS · iOS Web App
                        </span>
                        <div className="truncate text-base font-semibold text-[#FAFAFA]">
                          {track.fullTitle ?? track.title}
                        </div>
                        <div className="truncate text-xs text-[#A1A1B3]">{track.author}</div>
                        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${currentProgress}%`,
                              backgroundColor: track.accent,
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {PLAYLISTS_DATA.map((pl) => (
                        <div
                          key={pl.id}
                          className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#111115] p-2"
                        >
                          <img
                            src={pl.cover}
                            alt=""
                            className="h-9 w-9 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-0">
                            <div className="truncate text-xs font-medium text-[#FAFAFA]">
                              {pl.title}
                            </div>
                            <div className="font-mono text-[10px] text-[#727285]">
                              {pl.trackCount}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>

        {/* Cola interactiva lateral (4 columnas) */}
        <div className="flex flex-col justify-between bg-[#0D0D11]/70 p-4 sm:p-5 lg:col-span-4">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#727285]">
                Pistas de muestra ({SHOWCASE_TRACKS.length} / 29)
              </span>
              <span className="font-mono text-[11px] text-[#A1A1B3]">3 Eras</span>
            </div>

            <div className="space-y-1.5">
              {SHOWCASE_TRACKS.map((item, idx) => {
                const active = idx === trackIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTrack(idx)}
                    className={cn(
                      'flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-colors duration-200 cursor-pointer',
                      active
                        ? 'border-white/[0.14] bg-[#1A1A22]'
                        : 'border-transparent bg-transparent hover:border-white/[0.08] hover:bg-[#141419]'
                    )}
                  >
                    <img
                      src={item.cover}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-lg border border-white/[0.08] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: item.accent }}
                          aria-hidden="true"
                        />
                        <span className="truncate text-xs font-medium text-[#FAFAFA]">
                          {item.title}
                        </span>
                      </div>
                      <div className="truncate text-[11px] text-[#727285]">
                        {item.author} · {item.eraName}
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-[#727285]">{item.duration}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[11px] text-[#727285]">
            <span>Audio local sin anuncios</span>
            <span className="text-[#C084FC]">Android · iOS · PC</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
