import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Expand, MoveHorizontal, X } from 'lucide-react';
import { APP_SCREENSHOTS, type ScreenshotItem } from '@/data/catalog';
import { cn, MOTION_EASE } from '@/lib/utils';

export function ScreensGallerySection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [lightboxShot, setLightboxShot] = useState<ScreenshotItem | null>(null);

  const dragStateRef = useRef({
    active: false,
    hasDragged: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const total = APP_SCREENSHOTS.length;

  const syncActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    if (track.scrollLeft <= 16) {
      setActiveIndex(0);
      return;
    }
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 16) {
      setActiveIndex(total - 1);
      return;
    }

    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, [total]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      const track = trackRef.current;
      const slide = slideRefs.current[clamped];
      if (!track || !slide) return;

      const targetCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const desiredLeft = Math.max(0, targetCenter - track.clientWidth / 2);

      track.scrollTo({
        left: desiredLeft,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [prefersReduced, total]
  );

  // Sincronización fluida de índice en scroll horizontal
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        syncActiveFromScroll();
      });
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [syncActiveFromScroll]);

  // Arrastre fluido con ratón (sin interferir con swipe táctil nativo)
  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !trackRef.current) return;
    dragStateRef.current = {
      active: true,
      hasDragged: false,
      startX: event.pageX,
      startScrollLeft: trackRef.current.scrollLeft,
    };
    setIsDragging(true);
  };

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (!dragStateRef.current.active || !trackRef.current) return;
      const dx = event.pageX - dragStateRef.current.startX;
      if (Math.abs(dx) > 6) {
        dragStateRef.current.hasDragged = true;
      }
      trackRef.current.scrollLeft = dragStateRef.current.startScrollLeft - dx * 1.15;
    };

    const handleMouseUp = () => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      setIsDragging(false);
      syncActiveFromScroll();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [syncActiveFromScroll]);

  // Navegación por teclado en el lightbox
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
      {/* Cabecera de la galería + controles discretos */}
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#93C5FD]">
              [ 03 · CAPTURAS REALES DE LA APP ]
            </span>
            <h2 className="mt-4 text-3xl font-bold leading-[1.05] tracking-[-0.035em] text-white sm:text-5xl">
              Todas las pantallas.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {total} vistas capturadas directamente de ArixuMusic en ejecución. Desliza a izquierda
              y derecha o pulsa cualquier pantalla para verla a tamaño completo.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-xs tracking-[0.14em] text-[#64748B]">
              <strong className="font-medium text-white">{pad2(activeIndex + 1)}</strong> /{' '}
              {pad2(total)}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex <= 0}
                aria-label="Pantalla anterior"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#071124]/80 text-white transition-colors hover:border-[#93C5FD]/45 hover:bg-[#0D1F42] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex >= total - 1}
                aria-label="Pantalla siguiente"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#071124]/80 text-white transition-colors hover:border-[#93C5FD]/45 hover:bg-[#0D1F42] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Collage / Carrusel horizontal full-bleed deslizable */}
      <div className="relative mt-12 sm:mt-16">
        {/* Degradados laterales sutiles para profundidad */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-20 bg-gradient-to-r from-[#020307] to-transparent md:block"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-20 bg-gradient-to-l from-[#020307] to-transparent md:block"
          aria-hidden="true"
        />

        <div
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Collage deslizable de las 13 pantallas reales de ArixuMusic"
          onMouseDown={handleMouseDown}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              scrollToSlide(activeIndex + 1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              scrollToSlide(activeIndex - 1);
            }
          }}
          className={cn(
            'no-scrollbar flex items-start gap-5 overflow-x-auto px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] pt-4 pb-10 select-none sm:gap-7',
            isDragging
              ? 'cursor-grabbing snap-none'
              : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          )}
        >
          {APP_SCREENSHOTS.map((shot, idx) => {
            const isActive = idx === activeIndex;
            const staggerOffset = idx % 2 === 1 ? 'md:mt-10' : 'md:mt-0';

            return (
              <article
                key={shot.id}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (dragStateRef.current.hasDragged) return;
                  if (idx !== activeIndex) {
                    scrollToSlide(idx);
                  } else {
                    setLightboxShot(shot);
                  }
                }}
                className={cn(
                  'group relative w-[76vw] max-w-[300px] shrink-0 snap-center transition-all duration-300 sm:w-[290px]',
                  staggerOffset,
                  isActive ? 'opacity-100' : 'opacity-72 hover:opacity-95'
                )}
              >
                {/* Marco de teléfono editorial */}
                <div
                  className={cn(
                    'relative overflow-hidden rounded-[30px] border bg-[#060E1F] p-2 transition-all duration-300',
                    isActive
                      ? 'border-[#93C5FD]/40 shadow-[0_32px_90px_rgba(3,10,28,0.92)]'
                      : 'border-white/[0.09] shadow-[0_20px_50px_rgba(0,0,0,0.65)] group-hover:border-white/[0.20]'
                  )}
                >
                  <div className="relative overflow-hidden rounded-[22px] bg-[#020307]">
                    <img
                      src={shot.image}
                      alt={`Captura real de ArixuMusic: ${shot.title}`}
                      width={780}
                      height={1688}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                      className="h-auto w-full object-cover"
                    />
                  </div>

                  {/* Botón discreto ampliar */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxShot(shot);
                    }}
                    aria-label={`Ampliar captura ${shot.title}`}
                    className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.15] bg-[#020307]/75 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
                  >
                    <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                </div>

                {/* Pie editorial de la captura */}
                <div className="mt-4 px-1">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
                    <span className={isActive ? 'text-[#93C5FD]' : 'text-[#64748B]'}>
                      {shot.tag}
                    </span>
                    <span>[ {shot.indexLabel} ]</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-semibold tracking-[-0.02em] text-white">
                    {shot.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{shot.caption}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Indicadores inferiores + pista de deslizamiento */}
      <div className="mx-auto mt-2 max-w-7xl px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Ir a captura">
            {APP_SCREENSHOTS.map((shot, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={shot.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Ver pantalla ${shot.indexLabel}: ${shot.title}`}
                  onClick={() => scrollToSlide(idx)}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300 cursor-pointer',
                    active ? 'w-8 bg-white' : 'w-2 bg-white/20 hover:bg-white/40'
                  )}
                />
              );
            })}
          </div>

          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#64748B]">
            <MoveHorizontal className="h-3.5 w-3.5 text-[#93C5FD]" strokeWidth={1.5} />
            Desliza o arrastra hacia los lados
          </span>
        </div>
      </div>

      {/* Lightbox accesible a pantalla completa */}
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
