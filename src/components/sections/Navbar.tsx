import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { MOTION_EASE } from '@/lib/utils';

const NAV_LINKS = [
  { href: '#about', label: 'Esencia' },
  { href: '#marca', label: 'ArixuMusic' },
  { href: '#pantallas', label: 'Pantallas' },
  { href: '#descargas', label: 'Descargas' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex h-14 items-center justify-between rounded-full border border-white/[0.09] bg-[#020307]/65 px-3 pl-4 backdrop-blur-xl sm:px-4">
          {/* Izquierda: Identidad */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-85"
            aria-label="ArixuMusic Inicio"
          >
            <img
              src="./assets/branding/arixumusic-logo-oscuro.webp"
              alt="Logo oficial de ArixuMusic"
              className="h-7 w-7 rounded-full border border-white/[0.15] object-cover"
              width={28}
              height={28}
            />
            <span className="tracking-[-0.02em]">ArixuMusic</span>
          </a>

          {/* Centro: Enlaces editoriales limpios */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#94A3B8] transition-colors duration-200 hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Derecha: CTA limpio + menú móvil */}
          <div className="flex items-center gap-2">
            <ButtonLink href="#descargas" variant="primary" size="sm" className="hidden sm:inline-flex">
              Obtener app
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-[#071124]/80 text-white transition-colors hover:border-[#93C5FD]/40 md:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Menú móvil */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: MOTION_EASE }}
              aria-label="Navegación móvil"
              className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/[0.10] bg-[#040916]/95 p-2.5 backdrop-blur-xl md:hidden"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm text-[#94A3B8] transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-1 border-t border-white/[0.08] pt-2.5">
                <ButtonLink
                  href="#descargas"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Obtener app
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </ButtonLink>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
