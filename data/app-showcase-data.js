/**
 * Datos reales y verificados extraídos de `ArixuMusic/catalog-template/catalogo.json`
 * y de las pantallas reales de `composeApp` (`ArixuTheme.kt`, `HomeScreen.kt`,
 * `NowPlayingScreen.kt`, `LyricsView.kt`, `AboutImArixuScreen.kt`).
 *
 * Todas las rutas de portadas apuntan a archivos reales `.webp` copiados en `./assets/`.
 */

export const ERAS_DATA = [
  {
    id: 'era-operacion-temazo',
    name: 'Operación Temazo',
    count: 13,
    accent: '#FF4D8D',
    tag: '13 canciones · Era insignia',
    description: 'Temazos originales creados por la comunidad de ImArixu para Operación Temazo.',
    cover: './assets/covers/playlists/pl-operacion-temazo.webp',
    featuredTrack: 'Arixu en la casa · Neeusgoomiiis',
  },
  {
    id: 'era-batalla-arixulitos',
    name: 'Batalla de Arixulitos',
    count: 11,
    accent: '#7C4DFF',
    tag: '11 canciones · Duelos del chat',
    description: 'Tiraderas, barras y duelos musicales entre los arixulitos del canal.',
    cover: './assets/covers/playlists/pl-batalla-arixulitos.webp',
    featuredTrack: 'RIP LiViNg 💀 · Piyuyin',
  },
  {
    id: 'era-cumpleanos-arixu',
    name: 'Cumpleaños de Arixu',
    count: 5,
    accent: '#00E5FF',
    tag: '5 canciones · Homenaje',
    description: 'Canciones homenaje dedicadas a Ariadna (ImArixu) por su cumpleaños.',
    cover: './assets/covers/playlists/pl-cumpleanos-arixu.webp',
    featuredTrack: 'Aquí Seguimos, Ari · Rubenillo',
  },
];

export const PLAYLISTS_DATA = [
  {
    id: 'pl-esenciales-imarixu',
    title: 'Esenciales de ArixuMusic',
    subtitle: 'Selección destacada de las tres eras',
    trackCount: '7 temazos',
    accent: '#C084FC',
    cover: './assets/covers/playlists/pl-esenciales-imarixu.webp',
  },
  {
    id: 'pl-operacion-temazo',
    title: 'Operación Temazo',
    subtitle: 'Todos los temazos de la comunidad',
    trackCount: '13 temazos',
    accent: '#FF4D8D',
    cover: './assets/covers/playlists/pl-operacion-temazo.webp',
  },
  {
    id: 'pl-batalla-arixulitos',
    title: 'Batalla de Arixulitos',
    subtitle: 'Tiraderas y barras míticas del chat',
    trackCount: '11 temazos',
    accent: '#7C4DFF',
    cover: './assets/covers/playlists/pl-batalla-arixulitos.webp',
  },
  {
    id: 'pl-cumpleanos-arixu',
    title: 'Cumpleaños de Arixu',
    subtitle: 'Dedicatorias y regalos musicales para Ari',
    trackCount: '5 temazos',
    accent: '#00E5FF',
    cover: './assets/covers/playlists/pl-cumpleanos-arixu.webp',
  },
];

/**
 * Pistas reales seleccionadas para los mockups interactivos (Reproductor, Letras & Lore,
 * Inicio y Vista de Escritorio), representando fielmente las 3 eras del catálogo.
 */
export const SHOWCASE_TRACKS = [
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
        lines: [
          'Yeah-yeah…',
          'Arixu baby…',
          'La streamer favorita del party…',
        ],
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
        tag: 'INTRO – HABLADO',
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
        lines: [
          'Ey... ¿Querías el uno contra uno?',
          'Bueno... No hay paredes que te salven.',
        ],
      },
      {
        tag: 'VERSO 1',
        lines: [
          'Salto del bus directo al tiroteo,',
          'vos hablás de nivel, yo lo demuestro y no titubeo.',
          'Escuchás mis pasos, ya cambia tu expresión,',
          'because sabés que terminás en eliminación.',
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
        lines: [
          '"Chat… ¿estamos ready o qué?"',
          '"¡Full doble uve toda la partida!"',
        ],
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
    title: 'RIP LiViNg 💀',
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
          'llegó el in baneable, el que te pone a temblar.',
          'Piyuyín en la casa, ya me empiezan a nombrar,',
          'si entro en modo salvaje, el chat se va a descontrolar.',
        ],
      },
    ],
  },
];

export const COMMUNITY_ARTISTS = [
  { name: 'Piyuyin', cover: './assets/covers/tracks/ot-arixu-cortar-papas.webp', accent: '#FF4D8D' },
  { name: 'Neeusgoomiiis', cover: './assets/covers/tracks/ot-arixu-en-la-casa.webp', accent: '#FF4D8D' },
  { name: 'Noopo_Arxu', cover: './assets/covers/tracks/ot-arixu-especial-2.webp', accent: '#FF4D8D' },
  { name: 'Rubenillo', cover: './assets/covers/tracks/ca-aqui-seguimos-ari-rubenillo.webp', accent: '#00E5FF' },
  { name: 'LivingBenidorm', cover: './assets/covers/tracks/ba-livingbenidorm-living-the-king.webp', accent: '#7C4DFF' },
  { name: 'ferdinangwsk', cover: './assets/covers/tracks/ot-codigo-arixu.webp', accent: '#C084FC' },
];

/**
 * Capturas reales en alta resolución tomadas directamente de la app ArixuMusic
 * para la galería / collage interactivo deslizable.
 */
export const APP_SCREENSHOTS = [
  {
    id: 'shot-player',
    tag: 'Reproductor',
    title: 'Reproductor Panorámico',
    caption: 'Portada inmersiva a pantalla completa, nota de lore y sello Favorito Arixu.',
    accent: '#FF4D8D',
    image: './assets/screenshots/screen-player.webp',
  },
  {
    id: 'shot-lyrics',
    tag: 'Letras + Lore',
    title: 'Letras sincronizadas',
    caption: 'Sigue cada verso por secciones y descubre los créditos sin cortar el audio.',
    accent: '#C084FC',
    image: './assets/screenshots/screen-lyrics.webp',
  },
  {
    id: 'shot-home',
    tag: 'Pantalla principal',
    title: 'Inicio personalizado',
    caption: 'Saludo dinámico, accesos rápidos, Mixes de la comunidad y destacados.',
    accent: '#A855F7',
    image: './assets/screenshots/screen-home.webp',
  },
  {
    id: 'shot-explore',
    tag: 'Catálogo',
    title: 'Explorar y Buscador',
    caption: 'Busca al instante por título, autor o estilo y filtra entre las 3 Eras.',
    accent: '#C084FC',
    image: './assets/screenshots/screen-explore.webp',
  },
  {
    id: 'shot-era-temazo',
    tag: 'Era · 13 temas',
    title: 'Operación Temazo',
    caption: 'Los temazos originales de la comunidad con ambientación en magenta.',
    accent: '#FF4D8D',
    image: './assets/screenshots/screen-era-temazo.webp',
  },
  {
    id: 'shot-era-batalla',
    tag: 'Era · 11 temas',
    title: 'Batalla de Arixulitos',
    caption: 'Tiraderas, barras y enfrentamientos míticos del chat en violeta eléctrico.',
    accent: '#7C4DFF',
    image: './assets/screenshots/screen-era-batalla.webp',
  },
  {
    id: 'shot-era-cumple',
    tag: 'Era · 5 temas',
    title: 'Cumpleaños de Arixu',
    caption: 'Dedicatorias y regalos musicales especiales para Ari en cian luminoso.',
    accent: '#00E5FF',
    image: './assets/screenshots/screen-era-cumple.webp',
  },
  {
    id: 'shot-library',
    tag: 'Colección local',
    title: 'Biblioteca y Favoritos',
    caption: 'Listas guardadas, colección Tus Favoritos e historial 100% en tu dispositivo.',
    accent: '#C084FC',
    image: './assets/screenshots/screen-library.webp',
  },
  {
    id: 'shot-player-cumple',
    tag: 'Color adaptativo',
    title: 'Ambientación por Era',
    caption: 'Cada tema transforma la atmósfera del reproductor y muestra su contexto real.',
    accent: '#00E5FF',
    image: './assets/screenshots/screen-player-cumple.webp',
  },
  {
    id: 'shot-about',
    tag: 'Comunidad',
    title: 'Acerca de ImArixu',
    caption: 'Acceso al canal de Twitch, código de creador ARIXU en un toque y redes.',
    accent: '#9146FF',
    image: './assets/screenshots/screen-about.webp',
  },
  {
    id: 'shot-settings',
    tag: 'Preferencias',
    title: 'Ajustes y Privacidad',
    caption: 'Cambia entre modo Oscuro, Claro o Sistema sin cortes y activa ahorro de datos.',
    accent: '#C084FC',
    image: './assets/screenshots/screen-settings.webp',
  },
];
