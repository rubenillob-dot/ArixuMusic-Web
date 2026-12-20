import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { MOTION_EASE } from '@/lib/utils';

interface HeroVinylShowcaseProps {
  phoneFrontY: MotionValue<number>;
  phoneBackY: MotionValue<number>;
  reducedMotion: boolean;
}

export function HeroVinylShowcase({
  phoneFrontY,
  phoneBackY,
  reducedMotion,
}: HeroVinylShowcaseProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  // Coordenadas normalizadas [-1, 1] del puntero o giroscopio
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawIntensity = useMotionValue(0.35);

  const springConfig = { stiffness: 150, damping: 24, mass: 0.45 };
  const smoothX = useSpring(rawX, springConfig);
  const smoothY = useSpring(rawY, springConfig);
  const smoothIntensity = useSpring(rawIntensity, { stiffness: 120, damping: 26 });

  // Inclinación 3D sutil para el teléfono frontal (Modo Vinilo) y trasero (Portada)
  const frontRotateY = useTransform(smoothX, [-1, 1], [-8, 8]);
  const frontRotateX = useTransform(smoothY, [-1, 1], [7, -7]);
  const backRotateY = useTransform(smoothX, [-1, 1], [-4.5, 4.5]);
  const backRotateX = useTransform(smoothY, [-1, 1], [4, -4]);
  const backShiftX = useTransform(smoothX, [-1, 1], [7, -7]);

  // Posición y ángulo del brillo especular / anisotrópico del vinilo
  const sheenX = useTransform(smoothX, [-1, 1], [15, 85]);
  const sheenY = useTransform(smoothY, [-1, 1], [10, 58]);
  const conicAngle = useTransform(smoothX, [-1, 1], [28, 72]);

  // Reflejo especular radial controlado (azul hielo y blanco, acotado al disco superior)
  const specularGradient = useMotionTemplate`radial-gradient(210px circle at ${sheenX}% ${sheenY}%, rgba(255, 255, 255, 0.24) 0%, rgba(147, 197, 253, 0.14) 38%, rgba(59, 130, 246, 0.04) 64%, transparent 82%)`;

  // Brillo anisotrópico tipo surcos de vinilo LP en azul frío / blanco
  const vinylConicSheen = useMotionTemplate`conic-gradient(from ${conicAngle}deg at 22% 28%, transparent 0deg, rgba(219, 234, 254, 0.22) 26deg, transparent 62deg, transparent 175deg, rgba(147, 197, 253, 0.16) 208deg, transparent 248deg)`;

  // Brillo fino en el bisel de cristal
  const rimHighlight = useMotionTemplate`linear-gradient(${conicAngle}deg, rgba(255, 255, 255, 0.28) 0%, rgba(147, 197, 253, 0.12) 32%, transparent 62%)`;

  // Soporte pasivo opcional de giroscopio en móviles compatibles (sin bloquear ni pedir popups invasivos)
  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const isTouchLikely = window.matchMedia('(pointer: coarse)').matches;
    if (!isTouchLikely || !('DeviceOrientationEvent' in window)) return;

    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma === null || event.beta === null) return;
      const nx = Math.max(-1, Math.min(1, event.gamma / 28));
      const ny = Math.max(-1, Math.min(1, (event.beta - 45) / 28));
      rawX.set(nx * 0.65);
      rawY.set(ny * 0.65);
      rawIntensity.set(0.55);
    };

    window.addEventListener('deviceorientation', handleOrientation, { passive: true });
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [reducedMotion, rawX, rawY, rawIntensity]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === 'touch' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
    rawIntensity.set(0.85);
  };

  const handlePointerLeave = () => {
    if (reducedMotion) return;
    rawX.set(0);
    rawY.set(0);
    rawIntensity.set(0.35);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex items-center justify-center lg:col-span-5 lg:justify-end"
      style={{ perspective: '1200px' }}
    >
      <div className="relative h-[430px] w-full max-w-[360px] sm:h-[490px] sm:max-w-[410px]">
        {/* Halo azul frío discreto detrás de los dispositivos */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px]"
          style={{
            background:
              'radial-gradient(circle, rgba(59, 130, 246, 0.34) 0%, rgba(16, 44, 96, 0.14) 60%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        {/* Pantalla trasera (Reproductor / Vista Portada) con plano de profundidad */}
        <motion.div
          style={
            reducedMotion
              ? { y: phoneBackY }
              : {
                  y: phoneBackY,
                  x: backShiftX,
                  rotateX: backRotateX,
                  rotateY: backRotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -16, y: 24 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: MOTION_EASE }}
          className="absolute left-2 top-8 w-[178px] overflow-hidden rounded-[26px] border border-white/[0.12] bg-[#04070F] p-1.5 shadow-[0_32px_90px_rgba(0,0,0,0.82)] will-change-transform sm:left-0 sm:w-[205px]"
        >
          <img
            src="./assets/screenshots/screen-player.webp"
            alt="Captura real del reproductor de ArixuMusic"
            width={780}
            height={1688}
            className="h-auto w-full rounded-[20px] object-cover opacity-90"
          />
        </motion.div>

        {/* Pantalla protagonista (Modo Vinilo) con relieve 3D y reflejo especular controlado */}
        <motion.div
          style={
            reducedMotion
              ? { y: phoneFrontY }
              : {
                  y: phoneFrontY,
                  rotateX: frontRotateX,
                  rotateY: frontRotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: 16, y: 30 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: MOTION_EASE }}
          className="group absolute right-2 top-0 w-[198px] overflow-hidden rounded-[30px] border border-[#93C5FD]/35 bg-[#050B18] p-1.5 shadow-[0_42px_115px_rgba(2,6,18,0.95)] will-change-transform sm:right-0 sm:w-[232px]"
        >
          {/* Reflejo sutil en el borde metálico/cristal del marco */}
          {!reducedMotion ? (
            <motion.div
              aria-hidden="true"
              style={{ background: rimHighlight, opacity: smoothIntensity }}
              className="pointer-events-none absolute inset-0 rounded-[30px]"
            />
          ) : null}

          <div className="relative overflow-hidden rounded-[24px] bg-[#020307]">
            <img
              src="./assets/screenshots/screen-vinyl.webp"
              alt="Captura real del Modo Vinilo de ArixuMusic"
              width={780}
              height={1688}
              className="h-auto w-full object-cover"
            />

            {/* Capas ópticas acotadas únicamente al área superior del vinilo (nunca tapan controles ni texto) */}
            {!reducedMotion ? (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[62%] overflow-hidden"
                style={{
                  maskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 65%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(180deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 65%, transparent 100%)',
                }}
              >
                {/* Brillo anisotrópico siguiendo la curvatura del disco LP */}
                <motion.div
                  style={{
                    background: vinylConicSheen,
                    opacity: smoothIntensity,
                  }}
                  className="absolute inset-0 mix-blend-screen"
                />

                {/* Destello especular suave reactivo al ángulo */}
                <motion.div
                  style={{
                    background: specularGradient,
                    opacity: smoothIntensity,
                  }}
                  className="absolute inset-0 mix-blend-screen"
                />
              </div>
            ) : null}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
