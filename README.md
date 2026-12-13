<div align="center">

<img src="assets/branding/arixumusic-logo-oscuro.webp" alt="Logo de ArixuMusic" width="112" height="112" />

# ArixuMusic Web

**Página web oficial de presentación y descargas de ArixuMusic**  
El reproductor musical comunitario de [ImArixu](https://www.twitch.tv/imarixu) y los Arixulitos.

</div>

---

## Descripción

Repositorio independiente y estático dedicado exclusivamente a la landing / showcase de **ArixuMusic**, diseñado con estética de lanzamiento de producto tecnológico en modo oscuro, responsive para móviles (**Android** e **iOS**) y escritorio (**Windows** y **Mac**).

Incluye:
- **Mockups interactivos fieles a la app real** (Reproductor panorámico, Inicio, Letras y Lore, Acerca de ImArixu y vista panorámica de escritorio) usando los logos, mascota, portadas `.webp`, colores oficiales (`#121212`, `#C084FC`, `#FF4D8D`, `#7C4DFF`, `#00E5FF`) y metadatos reales del catálogo de 30 canciones y 3 eras.
- **Bloque de descargas preparado para el futuro** (APK de Android e iOS/Web PWA) gobernado desde un único archivo de configuración centralizada.
- **Guía de información e instalación paso a paso** para Android (`.apk`), iOS (Safari *Compartir > Añadir a pantalla de inicio*) y escritorio (Windows y Mac).
- **Workflow listo para GitHub Pages** sin pasos de compilación complejos.

---

## Estructura del proyecto

```text
ArixuMusic-Web/
├── .github/workflows/deploy-pages.yml   # Despliegue automático en GitHub Pages
├── .gitignore
├── index.html                           # Página principal showcase
├── README.md
├── config/
│   └── site-config.js                   # Configuración centralizada de enlaces (APK / iOS PWA)
├── data/
│   └── app-showcase-data.js             # Datos reales del catálogo (3 eras, 4 playlists, pistas y letras)
├── styles/
│   ├── tokens.css                       # Paleta oficial de ArixuMusic y variables CSS
│   ├── base.css                         # Base, botones, badges, toast y animaciones de scroll
│   ├── mockups.css                      # Marcos de smartphone y escritorio + pantallas fieles de la app
│   └── sections.css                     # Layout editorial responsive por secciones
├── scripts/
│   └── main.js                          # Interactividad de mockups, tabs, descargas y portapapeles
└── assets/
    ├── branding/                        # Logos, mascota Arixu y favicons oficiales
    └── covers/
        ├── playlists/                   # Portadas reales de las 4 playlists (.webp)
        └── tracks/                      # Portadas reales de canciones de las 3 eras (.webp)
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

- Cuando `url` está vacío (`""`), la web muestra automáticamente el estado **«Próximamente»** y dirige a la guía de instalación.
- En cuanto añades una URL válida (`https://...`), todos los botones del Hero y del centro de descargas pasan automáticamente a estado **«Disponible»**.

---

## Previsualización en local

Al ser una web con módulos ES (`type="module"`), ábrela con un servidor estático local (desde la carpeta `ArixuMusic-Web`):

```powershell
# Opción 1: Python (incluido en el entorno)
python -m http.server 8080

# Opción 2: Node.js
npx --yes serve -l 8080 .
```

Después abre `http://localhost:8080` en tu navegador.

---

## Subir a un repositorio nuevo en GitHub y desplegar en GitHub Pages

1. Crea un repositorio vacío en GitHub (por ejemplo `ArixuMusic-Web`, sin inicializar README ni `.gitignore`).
2. Conecta el remoto y sube la rama `main`:

```powershell
cd C:\Users\ruben\Documents\ArixuMusic-Web
git remote add origin https://github.com/rubenillob-dot/ArixuMusic-Web.git
git push -u origin main
```

3. En GitHub, entra en **Settings > Pages > Build and deployment**, selecciona **Source: GitHub Actions** (ya existe `.github/workflows/deploy-pages.yml`) y tu web quedará publicada automáticamente en `https://rubenillob-dot.github.io/ArixuMusic-Web/`.

---

## Créditos y aviso legal

- **Comunidad:** [ImArixu](https://www.twitch.tv/imarixu) y los Arixulitos · Código de creador: **`ARIXU`**
- **Diseño y desarrollo:** Rubén ([`@rubenillob-dot`](https://github.com/rubenillob-dot))
- Proyecto comunitario sin fines comerciales; la autoría de las canciones y letras corresponde a los miembros acreditados en cada pista.
