import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface HeroShaderCanvasProps {
  /** Referencia al contenedor del Hero para IntersectionObserver y seguimiento de puntero */
  containerRef: React.RefObject<HTMLElement | null>;
  /** Desactiva animación y WebGL si el usuario prefiere movimiento reducido */
  reducedMotion: boolean;
  /** Callback opcional cuando WebGL arranca correctamente o cae al fallback CSS */
  onStatusChange?: (active: boolean) => void;
}

const VERTEX_SHADER_SOURCE = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Fragment shader ligero: niebla/ondas volumétricas + spotlight reactivo al puntero
// Paleta luminosa en morado claro estilo Twitch, lavanda y blanco + grano fino anti-banding
const FRAGMENT_SHADER_SOURCE = `
  precision mediump float;

  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_mouseActive;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // FBM compacto de 3 octavas (muy ligero en GPU móvil y escritorio)
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    v += a * noise(p); p = rot * p * 2.02; a *= 0.5;
    v += a * noise(p); p = rot * p * 2.03; a *= 0.5;
    v += a * noise(p);
    return v;
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (u_mouse - 0.5) * vec2(aspect, 1.0);

    float t = u_time * 0.14;

    // Ondas volumétricas suaves en capas
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.6, -t * 0.35)),
      fbm(p * 1.45 + vec2(-t * 0.45, t * 0.5) + 4.1)
    );
    float fog = fbm(p * 1.7 + q * 0.95 + vec2(0.0, t * 0.25));

    // Onda sónica sutil desde la zona del producto (derecha)
    float dCenter = length(p - vec2(0.18, 0.04));
    float wave = sin(dCenter * 9.0 - u_time * 0.55) * 0.5 + 0.5;
    float sonicRing = smoothstep(0.95, 0.0, dCenter) * wave * 0.065;

    // Luz volumétrica principal (azul marino profundo hacia cobalto)
    float heroGlow = exp(-dot(p - vec2(0.16, 0.14), p - vec2(0.16, 0.14)) * 2.4);
    float leftFill = exp(-dot(p - vec2(-0.42, -0.26), p - vec2(-0.42, -0.26)) * 2.8);

    // Spotlight reactivo al puntero con caída suave
    float mouseDist = length(p - m);
    float spotlight = exp(-mouseDist * mouseDist * 5.2) * (0.32 + 0.28 * u_mouseActive);

    // Paleta luminosa estilo Twitch: morado base medio-claro, violeta Twitch, lavanda y brillo blanco
    vec3 colBase = vec3(0.310, 0.188, 0.580);      // #4F3094
    vec3 colEdge = vec3(0.247, 0.145, 0.475);      // #3F2579
    vec3 colTwitch = vec3(0.569, 0.275, 1.000);    // #9146FF
    vec3 colLavender = vec3(0.753, 0.588, 1.000);  // #C096FF
    vec3 colSoftWhite = vec3(0.955, 0.925, 1.000);

    // En pantallas estrechas (portrait) moderamos el brillo para preservar contraste alto del texto
    float portraitDamp = mix(0.72, 1.0, smoothstep(0.55, 1.1, aspect));

    vec3 color = colBase;
    color = mix(
      color,
      colTwitch,
      clamp((fog * 0.50 + heroGlow * 0.52 + leftFill * 0.26) * portraitDamp, 0.0, 0.78)
    );
    color = mix(
      color,
      colLavender,
      clamp((heroGlow * fog * 0.44 + spotlight * 0.48 + sonicRing * 1.45) * portraitDamp, 0.0, 0.58)
    );
    color += colSoftWhite * (spotlight * 0.11 + pow(heroGlow * fog, 2.2) * 0.14) * portraitDamp;

    // Viñeta suave en violeta (nunca negra) y transición limpia al tono base #4F3094 abajo
    float vignette = smoothstep(1.42, 0.22, length(p * vec2(0.88, 1.05)));
    color = mix(colEdge, color, mix(0.66, 1.0, vignette));
    float bottomFade = smoothstep(0.0, 0.24, uv.y);
    color = mix(colBase, color, bottomFade);

    // Grano sutil anti-banding
    float grain = (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.020;
    color += grain;

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function isLowEndDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const cores = navigator.hardwareConcurrency;
  const navWithMem = navigator as Navigator & { deviceMemory?: number };
  const memory = navWithMem.deviceMemory;
  const smallViewport = typeof window !== 'undefined' && window.innerWidth < 480;
  return (
    (typeof cores === 'number' && cores <= 2) ||
    (typeof memory === 'number' && memory <= 2) ||
    (smallViewport && typeof cores === 'number' && cores <= 4)
  );
}

export default function HeroShaderCanvas({
  containerRef,
  reducedMotion,
  onStatusChange,
}: HeroShaderCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    // Priorizar fluidez y accesibilidad: en reduced-motion o dispositivos de gama baja usamos fallback CSS
    if (reducedMotion || isLowEndDevice()) {
      setReady(false);
      setFailed(true);
      onStatusChange?.(false);
      return;
    }

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl =
      (canvas.getContext('webgl2', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      }) as WebGLRenderingContext | null) ||
      (canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      }) as WebGLRenderingContext | null);

    if (!gl) {
      setFailed(true);
      onStatusChange?.(false);
      return;
    }

    const vertexShader = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);

    if (!vertexShader || !fragmentShader) {
      if (vertexShader) gl.deleteShader(vertexShader);
      if (fragmentShader) gl.deleteShader(fragmentShader);
      setFailed(true);
      onStatusChange?.(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setFailed(true);
      onStatusChange?.(false);
      return;
    }

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setFailed(true);
      onStatusChange?.(false);
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      setFailed(true);
      onStatusChange?.(false);
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const mouseActiveLoc = gl.getUniformLocation(program, 'u_mouseActive');

    gl.useProgram(program);
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Estado de animación y puntero con lerp suave
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    let isContextLost = false;
    let startTime = performance.now();
    let elapsedTime = 0;

    const pointer = {
      x: 0.64,
      y: 0.54,
      targetX: 0.64,
      targetY: 0.54,
      active: 0,
      targetActive: 0,
    };

    const resize = () => {
      if (isContextLost) return;
      const rect = container.getBoundingClientRect();
      const maxDpr = window.innerWidth < 768 ? 1.0 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const renderFrame = (now: number) => {
      rafId = 0;
      if (!isVisible || !isTabVisible || isContextLost) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - startTime) / 1000));
      startTime = now;
      elapsedTime += dt;

      // Lerp independiente de framerate para movimiento sedoso del spotlight
      const lerpFactor = 1 - Math.exp(-5.5 * dt);
      pointer.x += (pointer.targetX - pointer.x) * lerpFactor;
      pointer.y += (pointer.targetY - pointer.y) * lerpFactor;
      pointer.active += (pointer.targetActive - pointer.active) * lerpFactor;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsedTime);
      gl.uniform2f(mouseLoc, pointer.x, pointer.y);
      gl.uniform1f(mouseActiveLoc, pointer.active);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (rafId || !isVisible || !isTabVisible || isContextLost) return;
      startTime = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointer.targetX = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      pointer.targetY = Math.max(0, Math.min(1, 1 - (event.clientY - rect.top) / rect.height));
      pointer.targetActive = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetX = 0.64;
      pointer.targetY = 0.54;
      pointer.targetActive = 0;
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      stopLoop();
      setReady(false);
      setFailed(true);
      onStatusChange?.(false);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && isTabVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    canvas.addEventListener('webglcontextlost', handleContextLost, false);

    resize();
    setFailed(false);
    setReady(true);
    onStatusChange?.(true);
    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      if (!isContextLost) {
        gl.bindBuffer(gl.ARRAY_BUFFER, null);
        gl.useProgram(null);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vertexShader);
        gl.deleteShader(fragmentShader);
      }
    };
  }, [containerRef, reducedMotion, onStatusChange]);

  if (failed) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-700',
        ready ? 'opacity-100' : 'opacity-0'
      )}
    />
  );
}
