import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';

interface WordSpec {
  word: string;
  align: string;
  opacityInput: number[];
  opacityOutput: number[];
  yInput: number[];
  yOutput: number[];
  scaleInput: number[];
  scaleOutput: number[];
  lineInput: number[];
  lineOutput: number[];
}

const ABOUT_WORDS: WordSpec[] = [
  {
    word: 'Comunidad.',
    align: 'self-start text-left',
    opacityInput: [0.0, 0.08, 0.26, 0.42, 0.54, 0.84, 0.96],
    opacityOutput: [0.07, 0.18, 1, 0.95, 0.3, 0.35, 0.92],
    yInput: [0.0, 0.26],
    yOutput: [42, 0],
    scaleInput: [0.0, 0.26],
    scaleOutput: [0.95, 1],
    lineInput: [0.08, 0.32],
    lineOutput: [0, 1],
  },
  {
    word: 'Arixu.',
    align: 'self-center text-center',
    opacityInput: [0.22, 0.36, 0.54, 0.68, 0.78, 0.86, 0.97],
    opacityOutput: [0.07, 0.2, 1, 0.95, 0.32, 0.4, 0.95],
    yInput: [0.24, 0.54],
    yOutput: [46, 0],
    scaleInput: [0.24, 0.54],
    scaleOutput: [0.95, 1],
    lineInput: [0.34, 0.58],
    lineOutput: [0, 1],
  },
  {
    word: 'Music.',
    align: 'self-end text-right',
    opacityInput: [0.5, 0.64, 0.84, 1],
    opacityOutput: [0.07, 0.22, 1, 1],
    yInput: [0.52, 0.84],
    yOutput: [48, 0],
    scaleInput: [0.52, 0.84],
    scaleOutput: [0.95, 1],
    lineInput: [0.62, 0.88],
    lineOutput: [0, 1],
  },
];

function ScrubWord({
  spec,
  progress,
}: {
  spec: WordSpec;
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, spec.opacityInput, spec.opacityOutput);
  const y = useTransform(progress, spec.yInput, spec.yOutput);
  const scale = useTransform(progress, spec.scaleInput, spec.scaleOutput);
  const lineScaleX = useTransform(progress, spec.lineInput, spec.lineOutput);

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`relative w-full will-change-transform ${spec.align}`}
    >
      <p className="m-0 text-[clamp(3.1rem,11.2vw,9.4rem)] font-bold leading-[0.94] tracking-[-0.048em] text-white">
        {spec.word}
      </p>
      <motion.span
        style={{ scaleX: lineScaleX }}
        aria-hidden="true"
        className="mt-3 block h-px w-full origin-left bg-gradient-to-r from-[#E2CEFF]/65 via-white/25 to-transparent"
      />
    </motion.div>
  );
}

export function AboutScrollSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.28,
  });

  const glowY = useTransform(smoothProgress, [0, 1], ['-16%', '18%']);
  const glowOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.22, 0.48, 0.34]);
  const barScaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);

  return (
    <section
      id="about"
      ref={containerRef}
      aria-label="Acerca de ArixuMusic"
      className={
        prefersReduced
          ? 'relative bg-[#4F3094] py-28 sm:py-36'
          : 'relative h-[265vh] bg-[#4F3094]'
      }
    >
      <div
        className={
          prefersReduced
            ? 'relative mx-auto flex max-w-7xl flex-col gap-10 px-6'
            : 'sticky top-0 flex h-screen w-full items-center overflow-hidden'
        }
      >
        {/* Fondo atmosférico luminoso en morado Twitch ligado al scroll */}
        <motion.div
          style={prefersReduced ? undefined : { y: glowY, opacity: glowOpacity }}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[68vh] w-[78vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(192, 150, 255, 0.55) 0%, rgba(145, 70, 255, 0.42) 46%, transparent 74%)',
            }}
          />
        </motion.div>

        <div className="film-grain pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay" />

        {/* Línea de progreso puramente visual (sin texto adicional) */}
        {!prefersReduced ? (
          <div
            className="pointer-events-none absolute inset-x-0 top-20 mx-auto max-w-7xl px-6"
            aria-hidden="true"
          >
            <div className="h-px w-full overflow-hidden bg-white/15">
              <motion.div
                style={{ scaleX: barScaleX }}
                className="h-full origin-left bg-gradient-to-r from-[#B892FF] via-[#E2CEFF] to-white"
              />
            </div>
          </div>
        ) : null}

        {/* ÚNICAMENTE las 3 palabras descriptivas de ArixuMusic */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center gap-6 px-6 sm:gap-8">
          {prefersReduced
            ? ABOUT_WORDS.map((spec) => (
                <div key={spec.word} className={`w-full ${spec.align}`}>
                  <p className="m-0 text-[clamp(3.1rem,11.2vw,9.4rem)] font-bold leading-[0.94] tracking-[-0.048em] text-white">
                    {spec.word}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-3 block h-px w-full bg-gradient-to-r from-[#E2CEFF]/55 via-white/25 to-transparent"
                  />
                </div>
              ))
            : ABOUT_WORDS.map((spec) => (
                <ScrubWord key={spec.word} spec={spec} progress={smoothProgress} />
              ))}
        </div>
      </div>
    </section>
  );
}
