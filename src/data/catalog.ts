export type EraId =
  | 'era-operacion-temazo'
  | 'era-batalla-arixulitos'
  | 'era-cumpleanos-arixu';

export type ScreenshotCategory = 'reproductor' | 'descubrir' | 'personalizacion';

export interface EraItem {
  id: EraId;
  name: string;
  shortName: string;
  count: number;
  accent: string;
  tag: string;
  description: string;
  cover: string;
  featuredTrack: string;
}

export interface PlaylistItem {
  id: string;
  title: string;
  subtitle: string;
  trackCount: string;
  accent: string;
  cover: string;
  eraId: EraId | 'all';
}

export interface LyricSection {
  tag: string;
  lines: string[];
}

export interface TrackItem {
  id: string;
  title: string;
  fullTitle?: string;
  author: string;
  eraId: EraId;
  eraName: string;
  style: string;
  accent: string;
  duration: string;
  currentTime: string;
  progressPct: number;
  cover: string;
  loreNote: string;
  credits: string;
  lyricsSections: LyricSection[];
}

export interface ScreenshotItem {
  id: string;
  tag: string;
  category: ScreenshotCategory;
  title: string;
  caption: string;
  accent: string;
  image: string;
}

export interface AppVibeTheme {
  id: string;
  name: string;
  description: string;
  accent: string;
  surfaceTint: string;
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

export const ERAS_DATA: EraItem[] = [
  {
    id: 'era-operacion-temazo',
    name: 'Operación Temazo',
    shortName: 'Operación Temazo',
    count: 13,
    accent: '#FF4D8D',
    tag: '13 canciones · Era insignia',
    description: 'Temazos originales nacidos en directo con el chat.',
    cover: './assets/covers/playlists/pl-operacion-temazo.webp',
    featuredTrack: 'Arixu en la casa · Neeusgoomiiis',
  },
  {
    id: 'era-batalla-arixulitos',
    name: 'Batalla de Arixulitos',
    shortName: 'Batalla Arixulitos',
    count: 11,
    accent: '#7C4DFF',
    tag: '11 canciones · Duelos del chat',
    description: 'Tiraderas, barras y duelos musicales de la comunidad.',
    cover: './assets/covers/playlists/pl-batalla-arixulitos.webp',
    featuredTrack: 'RIP LiViNg · Piyuyin',
  },
  {
    id: 'era-cumpleanos-arixu',
    name: 'Cumpleaños de Arixu',
    shortName: 'Cumpleaños Ari',
    count: 5,
    accent: '#00E5FF',
    tag: '5 canciones · Homenaje',
    description: 'Canciones homenaje dedicadas a Ariadna (ImArixu) por su cumpleaños.',
    cover: './assets/covers/playlists/pl-cumpleanos-arixu.webp',
    featuredTrack: 'Aquí Seguimos, Ari · Rubenillo',
  },
];

export const PLAYLISTS_DATA: PlaylistItem[] = [
  {
    id: 'pl-esenciales-imarixu',
    title: 'Esenciales de ArixuMusic',
    subtitle: 'Selección destacada de las tres eras',
    trackCount: '7 temazos',
    accent: '#C084FC',
    cover: './assets/covers/playlists/pl-esenciales-imarixu.webp',
    eraId: 'all',
  },
  {
    id: 'pl-operacion-temazo',
    title: 'Operación Temazo',
    subtitle: 'Todos los temazos de la comunidad',
    trackCount: '13 temazos',
    accent: '#FF4D8D',
    cover: './assets/covers/playlists/pl-operacion-temazo.webp',
    eraId: 'era-operacion-temazo',
  },
  {
    id: 'pl-batalla-arixulitos',
    title: 'Batalla de Arixulitos',
    subtitle: 'Tiraderas y barras míticas del chat',
    trackCount: '11 temazos',
    accent: '#7C4DFF',
    cover: './assets/covers/playlists/pl-batalla-arixulitos.webp',
    eraId: 'era-batalla-arixulitos',
  },
  {
    id: 'pl-cumpleanos-arixu',
    title: 'Cumpleaños de Arixu',
    subtitle: 'Dedicatorias y regalos musicales para Ari',
    trackCount: '5 temazos',
    accent: '#00E5FF',
    cover: './assets/covers/playlists/pl-cumpleanos-arixu.webp',
    eraId: 'era-cumpleanos-arixu',
  },
];

export const SHOWCASE_TRACKS: TrackItem[] = [
  {
    id: 'trk-ot-arixu-en-la-casa',
    title: 'Arixu en la casa',
    author: 'Neeusgoomiiis',
    eraId: 'era-operacion-temazo',
    eraName: 'Operación Temazo',
    style: 'Operación Temazo',
    accent: '#FF4D8D',
    duration: '2:01',
    currentTime: '0:54',
    progressPct: 45,
    cover: './assets/covers/tracks/ot-arixu-en-la-casa.webp',
    loreNote: 'Temazo de la comunidad de ImArixu (Operación Temazo).',
    credits: 'Letra: Neeusgoomiiis · Comunidad ImArixu',
    lyricsSections: [
      {
        tag: 'INTRO',
        lines: ['Yeah-yeah…', 'Arixu baby…', 'La streamer favorita del party…'],
      },
      {
        tag: 'VERSO 1',
        lines: [
          'Siempre activa, nunca baja el nivel,',
          'rubia peligrosa cuando entra en el canal.',
          'Gym por la mañana, por la tarde directo,',
          'y aunque falle jugadas, lo hace perfecto.',
        ],
      },
      {
        tag: 'CORO',
        lines: [
          'Arixu, prende el stream y sube la presión,',
          'todo el mundo activo cuando escucha su voz.',
          'Tiene flow, tiene vibra, tiene algo especial,',
          'hasta perdiendo queda espectacular.',
        ],
      },
    ],
  },
  {
    id: 'trk-ca-aqui-seguimos-ari-rubenillo',
    title: 'Aquí Seguimos, Ari',
    fullTitle: 'Aquí Seguimos, Ari (Feliz Cumpleaños)',
    author: 'Rubenillo',
    eraId: 'era-cumpleanos-arixu',
    eraName: 'Cumpleaños de Arixu',
    style: 'Homenaje / Cumpleaños',
    accent: '#00E5FF',
    duration: '4:50',
    currentTime: '1:48',
    progressPct: 37,
    cover: './assets/covers/tracks/ca-aqui-seguimos-ari-rubenillo.webp',
    loreNote: 'Dedicada a Ariadna (ImArixu). Crédito comunitario: Moderador.',
    credits: 'Letra: Rubenillo · Especial Cumpleaños de ImArixu',
    lyricsSections: [
      {
        tag: 'INTRO · HABLADO',
        lines: [
          'Un día encendiste la cámara por primera vez...',
          'y sin saberlo, creaste un hogar para todos nosotros.',
          'Para ti, Ari.',
        ],
      },
      {
        tag: 'ESTRIBILLO',
        lines: [
          'Feliz cumple, Ari, disfruta quién eres.',
          'Mira lo que has construido, y abraza lo que tienes.',
          'Cumpliendo tus metas, sumando otro año,',
          'hagas lo que hagas... jamás te soltamos.',
        ],
      },
      {
        tag: 'OUTRO',
        lines: [
          'Porque esta casa que has levantado,',
          'es el mejor rincón donde nos hemos quedado.',
          'Aquí seguimos, Ari... jamás te soltamos.',
        ],
      },
    ],
  },
  {
    id: 'trk-ba-livingbenidorm-living-the-king',
    title: 'Living the king',
    author: 'LivingBenidorm',
    eraId: 'era-batalla-arixulitos',
    eraName: 'Batalla de Arixulitos',
    style: 'Batalla / Rap',
    accent: '#7C4DFF',
    duration: '2:15',
    currentTime: '1:02',
    progressPct: 46,
    cover: './assets/covers/tracks/ba-livingbenidorm-living-the-king.webp',
    loreNote: 'Temazo de la comunidad de ImArixu (Batalla de Arixulitos).',
    credits: 'Letra: LivingBenidorm · Batalla de Arixulitos',
    lyricsSections: [
      {
        tag: 'INTRO',
        lines: ['Ey... ¿Querías el uno contra uno?', 'Bueno... No hay paredes que te salven.'],
      },
      {
        tag: 'VERSO 1',
        lines: [
          'Salto del bus directo al tiroteo,',
          'vos hablás de nivel, yo lo demuestro y no titubeo.',
          'Escuchás mis pasos, ya cambia tu expresión,',
          'porque sabés que terminás en eliminación.',
        ],
      },
    ],
  },
  {
    id: 'trk-ot-arixu-cortar-papas',
    title: 'Arixu Cortar Papas',
    author: 'Piyuyin',
    eraId: 'era-operacion-temazo',
    eraName: 'Operación Temazo',
    style: 'Operación Temazo',
    accent: '#FF4D8D',
    duration: '1:35',
    currentTime: '0:41',
    progressPct: 43,
    cover: './assets/covers/tracks/ot-arixu-cortar-papas.webp',
    loreNote: 'Temazo de la comunidad de ImArixu (Operación Temazo).',
    credits: 'Letra: Piyuyin · Comunidad ImArixu',
    lyricsSections: [
      {
        tag: 'CORO',
        lines: [
          'Seguimo’ chilling aunque cambie la marea',
          'El chat explotando cada vez que stream empieza',
          'Fortnite y reggaetón, la vibra nunca frena',
          'Con los VIP al lao’ la movie está completa',
        ],
      },
      {
        tag: 'PRE-CORO',
        lines: [
          'No es solo stream, es familia real',
          'Risas y momentos que no van a borrar',
          'Pero este combo sigue hasta el final',
        ],
      },
    ],
  },
  {
    id: 'trk-ot-codigo-arixu',
    title: 'Codigo ARIXU',
    author: 'ferdinangwsk',
    eraId: 'era-operacion-temazo',
    eraName: 'Operación Temazo',
    style: 'Operación Temazo',
    accent: '#FF4D8D',
    duration: '3:44',
    currentTime: '1:20',
    progressPct: 36,
    cover: './assets/covers/tracks/ot-codigo-arixu.webp',
    loreNote: 'Temazo de la comunidad de ImArixu (Operación Temazo).',
    credits: 'Letra: ferdinangwsk · Comunidad ImArixu',
    lyricsSections: [
      {
        tag: 'INTRO',
        lines: ['"Chat… ¿estamos ready o qué?"', '"¡Full doble uve toda la partida!"'],
      },
      {
        tag: 'ESTRIBILLO',
        lines: [
          'A-A-ARIxUUUU',
          'Pon el código en la tienda, tú ya sabes túúú.',
          'Toda la familia unida,',
          'Si Ari entra en el lobby… se viene otro triunfo.',
        ],
      },
    ],
  },
  {
    id: 'trk-ba-piyuyin-rip-living',
    title: 'RIP LiViNg',
    author: 'Piyuyin',
    eraId: 'era-batalla-arixulitos',
    eraName: 'Batalla de Arixulitos',
    style: 'Batalla / Rap',
    accent: '#7C4DFF',
    duration: '3:32',
    currentTime: '1:15',
    progressPct: 35,
    cover: './assets/covers/tracks/ba-piyuyin-rip-living.webp',
    loreNote: 'Temazo de la comunidad de ImArixu (Batalla de Arixulitos).',
    credits: 'Letra: Piyuyin · Batalla de Arixulitos',
    lyricsSections: [
      {
        tag: 'VERSO 1',
        lines: [
          'Llegó la máquina, la bestia, el animal,',
          'llegó el inbaneable, el que te pone a temblar.',
          'Piyuyín en la casa, ya me empiezan a nombrar,',
          'si entro en modo salvaje, el chat se va a descontrolar.',
        ],
      },
    ],
  },
];

export const APP_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'shot-player',
    tag: 'Reproductor',
    category: 'reproductor',
    title: 'Vista Portada',
    caption: 'Portada inmersiva, selector rápido, volumen lateral y lore.',
    accent: '#FF4D8D',
    image: './assets/screenshots/screen-player.webp',
  },
  {
    id: 'shot-vinyl',
    tag: 'Modo Vinilo',
    category: 'reproductor',
    title: 'Modo Vinilo',
    caption: 'Disco giratorio con arco curvo de progreso y sello Arixu.',
    accent: '#C084FC',
    image: './assets/screenshots/screen-vinyl.webp',
  },
  {
    id: 'shot-lyrics',
    tag: 'Letras',
    category: 'reproductor',
    title: 'Letras sincronizadas',
    caption: 'Verso activo al ritmo del tema con ajuste fino.',
    accent: '#C084FC',
    image: './assets/screenshots/screen-lyrics.webp',
  },
  {
    id: 'shot-queue',
    tag: 'Cola',
    category: 'reproductor',
    title: 'Siguiente en sonar',
    caption: 'Cambia de pista sin salir del reproductor.',
    accent: '#FF4D8D',
    image: './assets/screenshots/screen-queue.webp',
  },
  {
    id: 'shot-home',
    tag: 'Inicio',
    category: 'descubrir',
    title: 'Inicio editorial',
    caption: 'Accesos rápidos, Mixes de la comunidad y autores.',
    accent: '#A855F7',
    image: './assets/screenshots/screen-home.webp',
  },
  {
    id: 'shot-explore',
    tag: 'Catálogo',
    category: 'descubrir',
    title: 'Explorar',
    caption: 'Busca las 29 pistas por título, autor o letra.',
    accent: '#C084FC',
    image: './assets/screenshots/screen-explore.webp',
  },
  {
    id: 'shot-library',
    tag: 'Local',
    category: 'descubrir',
    title: 'Biblioteca',
    caption: 'Favoritos, listas guardadas e historial en tu dispositivo.',
    accent: '#00E5FF',
    image: './assets/screenshots/screen-library.webp',
  },
  {
    id: 'shot-settings',
    tag: 'Apariencia',
    category: 'personalizacion',
    title: 'Temas y Vibes',
    caption: '5 ambientes visuales y tipografía al instante.',
    accent: '#C084FC',
    image: './assets/screenshots/screen-settings.webp',
  },
  {
    id: 'shot-about',
    tag: 'Comunidad',
    category: 'personalizacion',
    title: 'Acerca de ImArixu',
    caption: 'Twitch, código ARIXU en un toque y redes oficiales.',
    accent: '#9146FF',
    image: './assets/screenshots/screen-about.webp',
  },
];

export const APP_VIBE_THEMES: AppVibeTheme[] = [
  {
    id: 'vibe-arixu',
    name: 'Arixu Lila',
    description: 'Identidad oficial de la app',
    accent: '#C084FC',
    surfaceTint: 'rgba(192, 132, 252, 0.08)',
  },
  {
    id: 'vibe-temazo',
    name: 'Temazo',
    description: 'Energía de Operación Temazo',
    accent: '#FF4D8D',
    surfaceTint: 'rgba(255, 77, 141, 0.08)',
  },
  {
    id: 'vibe-batalla',
    name: 'Batalla',
    description: 'Contraste de duelos del chat',
    accent: '#7C4DFF',
    surfaceTint: 'rgba(124, 77, 255, 0.08)',
  },
  {
    id: 'vibe-cumple',
    name: 'Homenaje',
    description: 'Acento cian de Cumpleaños',
    accent: '#00E5FF',
    surfaceTint: 'rgba(0, 229, 255, 0.08)',
  },
  {
    id: 'vibe-twitch',
    name: 'Directo',
    description: 'Ambiente de stream nocturno',
    accent: '#9146FF',
    surfaceTint: 'rgba(145, 70, 255, 0.08)',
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
        description: 'Pulsa el botón Android (APK) desde la sección de descargas.',
      },
      {
        number: '02',
        title: 'Permite la instalación',
        description: 'Activa «Permitir desde esta fuente» la primera vez que Android lo solicite.',
      },
      {
        number: '03',
        title: 'Instala y escucha',
        description: 'Abre ArixuMusic y reproduce las 29 canciones sin anuncios ni registro.',
      },
    ],
  },
  {
    id: 'ios',
    label: 'iPhone / iPad',
    badge: 'Safari PWA',
    summary: 'Se instala directamente desde Safari a pantalla completa, sin pasar por App Store.',
    steps: [
      {
        number: '01',
        title: 'Abre en Safari',
        description: 'Accede a ArixuMusic Web (PWA) desde Safari en tu iPhone o iPad.',
      },
      {
        number: '02',
        title: 'Pulsa Compartir',
        description: 'Toca el botón de Compartir en la barra inferior del navegador.',
      },
      {
        number: '03',
        title: 'Añade a inicio',
        description: 'Selecciona «Añadir a pantalla de inicio» y confirma para abrirla como app.',
      },
    ],
  },
  {
    id: 'desktop',
    label: 'Windows y Mac',
    badge: 'Web / Ventana',
    summary: 'Diseño panorámico adaptable a pantalla ancha en Chrome, Edge, Brave o Safari.',
    steps: [
      {
        number: '01',
        title: 'Abre la Web App',
        description: 'Entra desde tu navegador habitual en Windows o macOS.',
      },
      {
        number: '02',
        title: 'Instala en el sistema',
        description: 'Usa el icono de instalar en Chrome/Edge o Archivo > Añadir al Dock en Safari.',
      },
      {
        number: '03',
        title: 'Vista panorámica',
        description: 'Disfruta del catálogo, la cola y las letras sincronizadas en ventana dedicada.',
      },
    ],
  },
];
