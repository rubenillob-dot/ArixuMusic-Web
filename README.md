<div align="center">

<img src="public/assets/branding/arixumusic-logo-oscuro.webp" alt="Logo de ArixuMusic" width="112" height="112" />

# ArixuMusic Web

**Página web oficial de presentación y descargas de ArixuMusic**  
El reproductor musical comunitario de [ImArixu](https://www.twitch.tv/imarixu) y los Arixulitos.

</div>

---

## Descripción

Landing page oficial de **ArixuMusic**, construida con **Vite, React, TypeScript, Tailwind CSS v4, Motion y Lucide React** con una dirección de arte cinematográfica en **azul oscuro profundo, negro y blanco** inspirada en el minimalismo editorial de `unseen.co` y el revelado progresivo al scroll de `epic.net/en/`.

Incluye:
- **Hero atmosférico WebGL + Vinilo 3D (azul oscuro, negro y blanco):** fragment shader WebGL ligero (`3 KB` gzip, carga diferida, `dpr <= 1.5`, pausa automática al salir de vista y fallback CSS equivalente) + inclinación y reflejo especular 3D controlado en el vinilo.
- **Sección About progresiva al scroll:** revelado scrubbed ligado al scroll con la tríada esencial de ArixuMusic (*Comunidad. Arixu. Music.*), con soporte completo de `prefers-reduced-motion`.
- **Marca gigante + Visor apilado de 13 pantallas reales:** tipografía monumental **ArixuMusic** y visor interactivo de pantallas apiladas con profundidad, rotación y arrastre horizontal (táctil, ratón, botones y tabs directos) + vista ampliada.
- **Script reproducible de capturas reales:** regenera las capturas optimizadas directamente desde la app real con `npm run capture:screens` ([`scripts/capture-app-screenshots.mjs`](scripts/capture-app-screenshots.mjs)).
- **Centro de descargas y guía de instalación** gobernados desde [`config/site-config.js`](config/site-config.js).
- **Despliegue automático en GitHub Pages** mediante [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

---

## Estructura del proyecto

```text
ArixuMusic-Web/
├── .github/workflows/deploy-pages.yml   # Build y despliegue automático en GitHub Pages
├── config/
│   └── site-config.js                   # Configuración centralizada de enlaces (APK / iOS PWA)
├── public/assets/
│   ├── branding/                        # Logos, mascota y favicons oficiales
│   ├── covers/                          # Portadas reales de playlists y pistas (.webp)
│   └── screenshots/                     # 13 capturas reales optimizadas (.webp, 780×1688)
├── src/
│   ├── components/
│   │   ├── sections/                    # Navbar, HeroSection, AboutScrollSection, BrandMonumentSection, ScreensGallerySection, FinalCtaFooter
│   │   └── ui/                          # Primitivos UI (Button, Badge, Toast)
│   ├── config/siteConfig.ts             # Wrapper tipado sobre config/site-config.js
│   ├── data/catalog.ts                  # Metadatos de las 13 capturas y guías de instalación
│   ├── lib/utils.ts                     # Utilidades y curvas Motion
│   ├── App.tsx
│   ├── index.css                        # Paleta azul oscuro/negro/blanco, grano y Tailwind v4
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

---

## Desarrollo y compilación en local

```powershell
npm install
npm run dev
```

Para comprobar TypeScript y compilar producción:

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
