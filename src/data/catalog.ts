export interface ScreenshotItem {
  id: string;
  indexLabel: string;
  tag: string;
  title: string;
  caption: string;
  image: string;
}

export interface InstallPlatformGuide {
  id: 'android' | 'ios' | 'desktop';
  label: string;
  badge: string;
  summary: string;
  steps: {
    number: string;
    title: string;
    description: string;
  }[];
}

/**
 * Las 13 capturas reales y optimizadas (.webp, 780x1688) extraídas directamente
 * de la aplicación real ArixuMusic en ejecución.
 */
export const APP_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'shot-home',
    indexLabel: '01',
    tag: 'Inicio',
    title: 'Inicio editorial',
    caption: 'Accesos rápidos, Mixes de la comunidad y autores destacados.',
    image: './assets/screenshots/screen-home.webp',
  },
  {
    id: 'shot-player',
    indexLabel: '02',
    tag: 'Reproductor',
    title: 'Vista Portada',
    caption: 'Portada inmersiva, control lateral de volumen, favorito y lore.',
    image: './assets/screenshots/screen-player.webp',
  },
  {
    id: 'shot-vinyl',
    indexLabel: '03',
    tag: 'Modo Vinilo',
    title: 'Vinilo giratorio',
    caption: 'Disco concéntrico con arco curvo de progreso y sello Arixu.',
    image: './assets/screenshots/screen-vinyl.webp',
  },
  {
    id: 'shot-lyrics',
    indexLabel: '04',
    tag: 'Letras',
    title: 'Letras sincronizadas',
    caption: 'Seguimiento verso a verso al ritmo del tema con ajuste fino.',
    image: './assets/screenshots/screen-lyrics.webp',
  },
  {
    id: 'shot-queue',
    indexLabel: '05',
    tag: 'Cola',
    title: 'Siguiente en sonar',
    caption: 'Gestiona la cola y cambia de pista sin salir del reproductor.',
    image: './assets/screenshots/screen-queue.webp',
  },
  {
    id: 'shot-playlist',
    indexLabel: '06',
    tag: 'Era / Lista',
    title: 'Detalle de Playlist',
    caption: 'Listado completo de cada Era con portadas, duraciones y favoritos.',
    image: './assets/screenshots/screen-playlist.webp',
  },
  {
    id: 'shot-explore',
    indexLabel: '07',
    tag: 'Catálogo',
    title: 'Explorar',
    caption: 'Busca las 29 canciones por título, autor, Era o fragmento de letra.',
    image: './assets/screenshots/screen-explore.webp',
  },
  {
    id: 'shot-library',
    indexLabel: '08',
    tag: 'Local',
    title: 'Biblioteca',
    caption: 'Favoritos, listas guardadas y colecciones 100% en tu dispositivo.',
    image: './assets/screenshots/screen-library.webp',
  },
  {
    id: 'shot-recents',
    indexLabel: '09',
    tag: 'Historial',
    title: 'Recientes',
    caption: 'Vuelve al instante a los últimos temazos reproducidos en local.',
    image: './assets/screenshots/screen-recents.webp',
  },
  {
    id: 'shot-settings',
    indexLabel: '10',
    tag: 'Apariencia',
    title: 'Temas y Vibes',
    caption: '5 ambientes visuales, tipografía y preferencias al momento.',
    image: './assets/screenshots/screen-settings.webp',
  },
  {
    id: 'shot-about',
    indexLabel: '11',
    tag: 'Comunidad',
    title: 'Acerca de ImArixu',
    caption: 'Directos en Twitch, código ARIXU en un toque y redes oficiales.',
    image: './assets/screenshots/screen-about.webp',
  },
  {
    id: 'shot-info',
    indexLabel: '12',
    tag: 'Créditos',
    title: 'Información y legal',
    caption: 'Autoría comunitaria, estado del catálogo y proyecto sin fines comerciales.',
    image: './assets/screenshots/screen-info.webp',
  },
  {
    id: 'shot-developer',
    indexLabel: '13',
    tag: 'Autoría',
    title: 'Desarrollador',
    caption: 'Perfiles técnicos verificados y soporte del proyecto comunitario.',
    image: './assets/screenshots/screen-developer.webp',
  },
];

export const INSTALL_GUIDES: InstallPlatformGuide[] = [
  {
    id: 'android',
    label: 'Android (APK)',
    badge: 'Android 8.0+',
    summary: 'App nativa con audio en segundo plano y controles en pantalla de bloqueo.',
    steps: [
      {
        number: '01',
        title: 'Descarga el APK',
        description: 'Pulsa el botón Android (APK) en la tarjeta superior.',
      },
      {
        number: '02',
        title: 'Permite la instalación',
        description: 'Activa «Permitir desde esta fuente» la primera vez que Android lo pida.',
      },
      {
        number: '03',
        title: 'Instala y escucha',
        description: 'Abre ArixuMusic y disfruta las 29 canciones en local sin anuncios.',
      },
    ],
  },
  {
    id: 'ios',
    label: 'iPhone / iPad',
    badge: 'Safari PWA',
    summary: 'Se añade a inicio desde Safari a pantalla completa, sin App Store.',
    steps: [
      {
        number: '01',
        title: 'Abre en Safari',
        description: 'Accede a ArixuMusic Web (PWA) desde Safari en tu iPhone o iPad.',
      },
      {
        number: '02',
        title: 'Pulsa Compartir',
        description: 'Toca el botón de Compartir en la barra inferior de Safari.',
      },
      {
        number: '03',
        title: 'Añade a inicio',
        description: 'Elige «Añadir a pantalla de inicio» y ábrela como app nativa.',
      },
    ],
  },
  {
    id: 'desktop',
    label: 'Windows y Mac',
    badge: 'Web / Ventana',
    summary: 'Diseño adaptable a pantalla ancha en Chrome, Edge, Brave o Safari.',
    steps: [
      {
        number: '01',
        title: 'Abre la Web App',
        description: 'Entra desde tu navegador habitual en Windows o macOS.',
      },
      {
        number: '02',
        title: 'Instala como app',
        description: 'Usa el icono de instalar en Chrome/Edge o Archivo > Añadir al Dock en Safari.',
      },
      {
        number: '03',
        title: 'Vista panorámica',
        description: 'Disfruta del catálogo, letras y cola en ventana independiente.',
      },
    ],
  },
];
