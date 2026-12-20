import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { MOTION_EASE } from '@/lib/utils';

const NAV_LINKS = [
  { href: '#funciones', label: 'Funciones' },
  { href: '#showcase', label: 'Pantallas' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#descargas', label: 'Instalar' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <header className="sticky top-4 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="surface-glass flex h-14 items-center justify-between rounded-full px-3 pl-3.5 sm:px-4">
          {/* Izquierda: Logo */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 rounded-full pr-2 text-sm font-semibold tracking-tight text-[#FAFAFA] transition-opacity hover:opacity-90"
            aria-label="ArixuMusic Inicio"
          >
            <img
              src="./assets/branding/arixumusic-logo-oscuro.webp"
              alt="Logo oficial de ArixuMusic"
              className="h-8 w-8 rounded-full border border-white/[0.10] object-cover"
              width={32}
              height={32}
            />
            <span className="flex items-center gap-2">
              <span>ArixuMusic</span>
              <span className="hidden rounded-full border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#727285] sm:inline-block">
                ImArixu
              </span>
            </span>
          </a>

          {/* Centro: 4 enlaces limpios */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3.5 py-1.5 text-sm text-[#A1A1B3] transition-colors duration-200 hover:bg-white/[0.05] hover:text-[#FAFAFA]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Derecha: CTA tipo pill + menú móvil */}
          <div className="flex items-center gap-2">
            <ButtonLink href="#descargas" variant="primary" size="sm" className="hidden sm:inline-flex">
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              Obtener app
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#141419] text-[#FAFAFA] transition-colors hover:border-white/[0.16] hover:bg-[#1A1A22] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Drawer móvil */}
        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              aria-label="Navegación móvil"
              className="surface-glass mt-2 flex flex-col gap-1 rounded-2xl p-2 md:hidden"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-sm text-[#A1A1B3] transition-colors hover:bg-white/[0.05] hover:text-[#FAFAFA]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-1 border-t border-white/[0.08] pt-2">
                <ButtonLink
                  href="#descargas"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  <Download className="h-4 w-4" strokeWidth={1.5} />
                  Obtener app
                </ButtonLink>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
