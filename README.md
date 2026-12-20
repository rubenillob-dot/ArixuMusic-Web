<div align="center">

<img src="public/assets/branding/arixumusic-logo-oscuro.webp" alt="Logo de ArixuMusic" width="112" height="112" />

# ArixuMusic Web

**Página web oficial de presentación y descargas de ArixuMusic**  
El reproductor musical comunitario de [ImArixu](https://www.twitch.tv/imarixu) y los Arixulitos.

</div>

---

## Descripción

Landing page oficial de **ArixuMusic**, construida con **Vite, React, TypeScript, Tailwind CSS, Motion y Lucide React**, manteniendo la paleta oficial de ArixuMusic (`#09090B`, `#111115`, `#C084FC`, `#FF4D8D`, `#7C4DFF`, `#00E5FF`) con un diseño minimalista de alto contraste y 100% responsive para móviles (**Android** e **iOS**) y escritorio (**Windows** y **Mac**).

Incluye:
- **Hero con escenario interactivo:** reproductor en vivo, Modo Vinilo giratorio, letras sincronizadas con lore y vista de escritorio PWA conectados a pistas reales de las 3 eras.
- **Bento Grid interactivo:** micro-componentes interactivos para Modo Vinilo, letras sincronizadas, 5 Temas y Vibes, guía multiplataforma, sello Arixu local y código de creador `ARIXU`.
- **Showcase y catálogo filtrables:** galería de las 9 capturas reales con vista ampliada y explorador de las 29 canciones en 3 Eras y 4 playlists oficiales.
- **Centro de descargas centralizado** gobernado desde [`config/site-config.js`](config/site-config.js).
- **Workflow automático para GitHub Pages** en [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

---

## Estructura del proyecto

```text
ArixuMusic-Web/
├── .github/workflows/deploy-pages.yml   # Build y despliegue automático en GitHub Pages
├── config/
│   └── site-config.js                   # Configuración centralizada de enlaces (APK / iOS PWA)
├── public/assets/                       # Branding, portadas reales (.webp) y capturas de la app
├── src/
│   ├── components/
│   │   ├── sections/                    # Navbar, HeroSection, HeroStage, FeaturesBento, InteractiveShowcase, FinalCtaFooter
│   │   └── ui/                          # Primitivos minimalistas (Button, Badge, Toast)
│   ├── config/siteConfig.ts             # Wrapper tipado sobre config/site-config.js
│   ├── data/catalog.ts                  # Catálogo real (3 eras, 4 playlists, pistas, letras y capturas)
│   ├── lib/utils.ts                     # Utilidades y curvas Motion
│   ├── App.tsx
│   ├── index.css                        # Tokens de ArixuMusic y Tailwind CSS v4
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## Cómo activar los enlaces definitivos de descarga (Android APK e iOS PWA)

Edita únicamente [`config/site-config.js`](config/site-config.js):

```js
downloads: {
  androidApk: {
    url: 'https://github.com/TU-USUARIO/ArixuMusic/releases/latest/download/ArixuMusic.apk',
    ...
  },
  iosPwa: {
    url: 'https://rubenillob-dot.github.io/ArixuMusic/',
    ...
  },
}
```

- Cuando `url` está vacío (`""`), la web muestra automáticamente el estado **«Próximamente»**.
- En cuanto añades una URL válida (`https://...`), todos los botones del Hero y del centro de descargas pasan automáticamente a estado **«Disponible»**.

---

## Desarrollo y compilación en local

```powershell
npm install
npm run dev
```

Para comprobar tipos y generar el build de producción:

```powershell
npm run typecheck
npm run build
npm run preview
```

---

## Créditos y aviso legal

- **Comunidad:** [ImArixu](https://www.twitch.tv/imarixu) y los Arixulitos · Código de creador: **`ARIXU`**
- **Diseño y desarrollo:** Rubén ([`@rubenillob-dot`](https://github.com/rubenillob-dot))
- Proyecto comunitario sin fines comerciales; la autoría de las canciones y letras corresponde a los miembros acreditados en cada pista.
