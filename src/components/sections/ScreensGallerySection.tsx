import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { ArrowLeft, ArrowRight, Expand, MoveHorizontal, X } from 'lucide-react';
import { APP_SCREENSHOTS, type ScreenshotItem } from '@/data/catalog';
import { cn, MOTION_EASE } from '@/lib/utils';

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

function useDeckMetrics() {
  const [width, setWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  if (width < 640) {
    return { step1X: 88, step2X: 138, cardWidth: 212 };
  }
  if (width < 1024) {
    return { step1X: 152, step2X: 256, cardWidth: 242 };
  }
  return { step1X: 204, step2X: 368, cardWidth: 266 };
}

interface ActiveDraggableCardProps {
  shot: ScreenshotItem;
  cardWidth: number;
  prefersReduced: boolean;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
  onOpenLightbox: () => void;
}

function ActiveDraggableCard({
  shot,
  cardWidth,
  prefersReduced,
  onSwipeNext,
  onSwipePrev,
  onOpenLightbox,
}: ActiveDraggableCardProps) {
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-220, 0, 220], [-11, 0, 11]);
  const draggedRef = useRef(false);

  const handleDragStart = () => {
    draggedRef.current = false;
  };

  const handleDrag = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 8) {
      draggedRef.current = true;
    }
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 58;
    const velocityThreshold = 420;
    if (info.offset.x < -threshold || info.velocity.x < -velocityThreshold) {
      onSwipeNext();
    } else if (info.offset.x > threshold || info.velocity.x > velocityThreshold) {
      onSwipePrev();
    }
  };

  return (
    <motion.div
      drag={prefersReduced ? false : 'x'}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.48}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      style={prefersReduced ? undefined : { x: dragX, rotate: dragRotate }}
      whileDrag={prefersReduced ? undefined : { scale: 1.02, cursor: 'grabbing' }}
      onClick={() => {
        if (!draggedRef.current) {
          onOpenLightbox();
        }
      }}
      className={cn(
        'group relative select-none overflow-hidden rounded-[32px] border border-[#93C5FD]/45 bg-[#060E1F] p-2 shadow-[0_36px_100px_rgba(2,8,24,0.95)]',
        !prefersReduced && 'cursor-grab active:cursor-grabbing'
      )}
      aria-label={`Pantalla activa ${shot.title}. Arrastra para cambiar o pulsa para ampliar.`}
    >
      <div className="relative overflow-hidden rounded-[24px] bg-[#020307]">
        <img
          src={shot.image}
          alt={`Captura real de ArixuMusic: ${shot.title}`}
          width={780}
          height={1688}
          draggable={false}
          className="h-auto w-full object-cover"
          style={{ width: cardWidth - 16 }}
        />
      </div>

      {/* Brillo sutil superior tipo cristal */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-white/[0.10]"
        aria-hidden="true"
      />

      {/* Botón discreto de ampliar */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenLightbox();
        }}
        aria-label={`Ampliar captura ${shot.title}`}
        className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.16] bg-[#020307]/75 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
      >
        <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </motion.div>
  );
}

export function ScreensGallerySection() {
  const prefersReduced = useReducedMotion() ?? false;
  const metrics = useDeckMetrics();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lightboxShot, setLightboxShot] = useState<ScreenshotItem | null>(null);
  const tabsRowRef = useRef<HTMLDivElement>(null);

  const total = APP_SCREENSHOTS.length;
  const activeShot = APP_SCREENSHOTS[activeIndex];

  const goToIndex = useCallback(
    (nextIndex: number, explicitDir?: 1 | -1) => {
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === activeIndex) return;
      const computedDir =
        explicitDir ?? (getCircularOffset(normalized, activeIndex, total) >= 0 ? 1 : -1);
      setDirection(computedDir);
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const goNext = useCallback(() => goToIndex(activeIndex + 1, 1), [activeIndex, goToIndex]);
  const goPrev = useCallback(() => goToIndex(activeIndex - 1, -1), [activeIndex, goToIndex]);

  // Mantener visible el tab activo en la barra inferior
  useEffect(() => {
    const container = tabsRowRef.current;
    if (!container) return;
    const activeTab = container.querySelector<HTMLButtonElement>('[data-active-tab="true"]');
    if (!activeTab) return;
    const targetLeft =
      activeTab.offsetLeft - container.clientWidth / 2 + activeTab.clientWidth / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, [activeIndex, prefersReduced]);

  // Teclado en el lightbox
  useEffect(() => {
    if (!lightboxShot) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxShot(null);
      } else if (event.key === 'ArrowRight') {
        const idx = APP_SCREENSHOTS.findIndex((s) => s.id === lightboxShot.id);
        setLightboxShot(APP_SCREENSHOTS[(idx + 1) % total]);
      } else if (event.key === 'ArrowLeft') {
        const idx = APP_SCREENSHOTS.findIndex((s) => s.id === lightboxShot.id);
        setLightboxShot(APP_SCREENSHOTS[(idx - 1 + total) % total]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxShot, total]);

  const navigateLightbox = (delta: -1 | 1) => {
    if (!lightboxShot) return;
    const idx = APP_SCREENSHOTS.findIndex((s) => s.id === lightboxShot.id);
    setLightboxShot(APP_SCREENSHOTS[(idx + delta + total) % total]);
  };

  const pad2 = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="pantallas"
      className="relative overflow-hidden bg-[#020307] py-24 sm:py-28 md:py-36"
    >
      {/* Fondo atmosférico azul profundo sutil detrás del mazo */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.24) 0%, rgba(10, 26, 58, 0.24) 50%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Cabecera + controles principales */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#93C5FD]">
              [ 03 · TODAS LAS PANTALLAS REALES ]
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl">
              Explora cada vista.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {total} capturas reales extraídas directamente de ArixuMusic. Arrastra la pantalla
              central, haz clic en las tarjetas laterales o elige cualquier vista abajo.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-1 font-mono text-xs tracking-[0.14em] text-[#64748B]">
              <strong className="font-medium text-white">{pad2(activeIndex + 1)}</strong> /{' '}
              {pad2(total)}
            </span>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Pantalla anterior"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#071124]/85 text-white transition-colors hover:border-[#93C5FD]/50 hover:bg-[#0D1F42] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Pantalla siguiente"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#071124]/85 text-white transition-colors hover:border-[#93C5FD]/50 hover:bg-[#0D1F42] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => setLightboxShot(activeShot)}
              aria-label={`Ver ${activeShot.title} a tamaño completo`}
              className="hidden h-11 items-center gap-2 rounded-full border border-white/[0.12] bg-[#071124]/85 px-4 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#93C5FD]/50 hover:text-white sm:inline-flex cursor-pointer"
            >
              <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
              Ampliar
            </button>
          </div>
        </div>

        {/* ==================================================================
            VISOR APILADO INTERACTIVO (TRANSICIÓN CON PROFUNDIDAD Y ROTACIÓN)
            Inspirado en el bloque interactivo de experiencethebestyou.com
            ================================================================== */}
        <div
          tabIndex={0}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Visor apilado de las 13 pantallas reales de ArixuMusic"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              goNext();
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goPrev();
            }
          }}
          className="relative mt-10 flex h-[480px] w-full items-center justify-center sm:mt-14 sm:h-[560px] lg:h-[620px]"
          style={{ perspective: '1300px' }}
        >
          {APP_SCREENSHOTS.map((shot, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            const absOffset = Math.abs(offset);

            // Renderizamos únicamente las 5 capas visibles + 2 de entrada/salida suave (60fps)
            if (absOffset > 3) return null;

            const isCenter = offset === 0;
            const isVisibleLayer = absOffset <= 2;

            const targetX =
              offset === 0
                ? 0
                : offset === 1
                  ? metrics.step1X
                  : offset === -1
                    ? -metrics.step1X
                    : offset === 2
                      ? metrics.step2X
                      : offset === -2
                        ? -metrics.step2X
                        : offset > 0
                          ? metrics.step2X + 110
                          : -(metrics.step2X + 110);

            const targetY =
              offset === 0 ? 0 : absOffset === 1 ? 22 : absOffset === 2 ? 48 : 64;

            const targetScale =
              offset === 0 ? 1 : absOffset === 1 ? 0.86 : absOffset === 2 ? 0.72 : 0.62;

            const targetRotate =
              offset === 0
                ? 0
                : offset === 1
                  ? 7.5
                  : offset === -1
                    ? -7.5
                    : offset === 2
                      ? 14
                      : offset === -2
                        ? -14
                        : offset > 0
                          ? 18
                          : -18;

            const targetOpacity =
              offset === 0 ? 1 : absOffset === 1 ? 0.74 : absOffset === 2 ? 0.34 : 0;

            const zIndex = offset === 0 ? 30 : absOffset === 1 ? 20 : absOffset === 2 ? 10 : 1;

            return (
              <motion.div
                key={shot.id}
                initial={false}
                animate={
                  prefersReduced
                    ? {
                        x: isCenter ? 0 : offset * 40,
                        y: 0,
                        scale: isCenter ? 1 : 0.94,
                        rotate: 0,
                        opacity: isCenter ? 1 : 0,
                      }
                    : {
                        x: targetX,
                        y: targetY,
                        scale: targetScale,
                        rotate: targetRotate,
                        opacity: targetOpacity,
                      }
                }
                transition={
                  prefersReduced
                    ? { duration: 0.2, ease: 'easeOut' }
                    : {
                        type: 'spring',
                        stiffness: 270,
                        damping: 26,
                        mass: 0.85,
                      }
                }
                style={{
                  zIndex,
                  width: metrics.cardWidth,
                  pointerEvents: isVisibleLayer ? 'auto' : 'none',
                }}
                className="absolute will-change-transform"
              >
                {isCenter ? (
                  <ActiveDraggableCard
                    shot={shot}
                    cardWidth={metrics.cardWidth}
                    prefersReduced={prefersReduced}
                    onSwipeNext={goNext}
                    onSwipePrev={goPrev}
                    onOpenLightbox={() => setLightboxShot(shot)}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => goToIndex(idx, offset > 0 ? 1 : -1)}
                    aria-label={`Ver pantalla ${shot.title}`}
                    className="group relative block w-full overflow-hidden rounded-[30px] border border-white/[0.12] bg-[#060E1F] p-2 text-left shadow-[0_24px_65px_rgba(0,0,0,0.75)] transition-colors duration-200 hover:border-[#93C5FD]/40 cursor-pointer"
                  >
                    <div className="relative overflow-hidden rounded-[22px] bg-[#020307]">
                      <img
                        src={shot.image}
                        alt={`Vista previa de ${shot.title}`}
                        width={780}
                        height={1688}
                        loading={absOffset <= 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        className="h-auto w-full object-cover"
                      />
                      {/* Velo oscuro sutil para enfatizar la tarjeta central */}
                      <div className="pointer-events-none absolute inset-0 bg-[#020307]/25 transition-opacity duration-200 group-hover:opacity-0" />
                    </div>
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* ==================================================================
            DESCRIPCIÓN SINCRONIZADA + TABS DE LAS 13 PANTALLAS
            (Separado con margen limpio para no solapar jamás los mockups)
            ================================================================== */}
        <div className="mx-auto mt-6 max-w-2xl text-center" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeShot.id}
              initial={
                prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * 24, y: 4 }
              }
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
              exit={
                prefersReduced ? { opacity: 0 } : { opacity: 0, x: direction * -24, y: -4 }
              }
              transition={{ duration: 0.26, ease: MOTION_EASE }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#93C5FD]/25 bg-[#08152F]/75 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#DBEAFE]">
                <span>[ {activeShot.indexLabel} ]</span>
                <span>{activeShot.tag}</span>
              </span>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                {activeShot.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {activeShot.caption}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
            <MoveHorizontal className="h-3.5 w-3.5 text-[#93C5FD]" strokeWidth={1.5} />
            Arrastra o desliza horizontalmente
          </div>
        </div>

        {/* Barra de tabs interactivos para saltar directo a cualquiera de las 13 pantallas */}
        <div className="mt-8 border-t border-white/[0.08] pt-6">
          <div
            ref={tabsRowRef}
            role="tablist"
            aria-label="Seleccionar pantalla de ArixuMusic"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
          >
            {APP_SCREENSHOTS.map((shot, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  data-active-tab={active ? 'true' : undefined}
                  aria-selected={active}
                  onClick={() => goToIndex(idx)}
                  className={cn(
                    'relative inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer',
                    active
                      ? 'border-white/70 text-[#020307]'
                      : 'border-white/[0.09] bg-[#071124]/60 text-[#94A3B8] hover:border-[#93C5FD]/35 hover:text-white'
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="deck-active-pill"
                      transition={{ duration: 0.28, ease: MOTION_EASE }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  ) : null}
                  <span
                    className={cn(
                      'relative z-10 font-mono text-[10px]',
                      active ? 'text-[#020307]/70' : 'text-[#64748B]'
                    )}
                  >
                    {shot.indexLabel}
                  </span>
                  <span className="relative z-10">{shot.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox accesible a tamaño completo */}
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
            aria-label={`Vista ampliada: ${lightboxShot.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020307]/90 p-4 backdrop-blur-xl sm:p-6"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#060D1E]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#93C5FD]">
                    [ {lightboxShot.indexLabel} · {lightboxShot.tag} ]
                  </span>
                  <h3 className="text-base font-semibold text-white">{lightboxShot.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxShot(null)}
                  aria-label="Cerrar vista ampliada"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#0B1834] text-white transition-colors hover:border-[#93C5FD]/40 cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center bg-[#020307] p-6">
                <button
                  type="button"
                  onClick={() => navigateLightbox(-1)}
                  aria-label="Captura anterior"
                  className="absolute left-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#071124]/90 text-white transition-colors hover:border-[#93C5FD]/40 cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                </button>

                <img
                  src={lightboxShot.image}
                  alt={lightboxShot.title}
                  className="max-h-[68vh] w-auto rounded-[24px] border border-white/[0.14] object-contain shadow-2xl"
                />

                <button
                  type="button"
                  onClick={() => navigateLightbox(1)}
                  aria-label="Siguiente captura"
                  className="absolute right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#071124]/90 text-white transition-colors hover:border-[#93C5FD]/40 cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="border-t border-white/[0.08] px-5 py-3 text-center text-xs text-[#94A3B8]">
                {lightboxShot.caption}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
