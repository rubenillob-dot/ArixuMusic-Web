/**
 * ============================================================================
 * CONFIGURACIÓN CENTRALIZADA DE ARIXUMUSIC WEB
 * ============================================================================
 * Edita únicamente este archivo cuando tengas disponibles las URLs finales
 * del APK de Android o de la Web App (PWA) para iOS y escritorio.
 *
 * - Si dejas `url` vacío (""), los botones mostrarán automáticamente el estado
 *   "Próximamente" y guiarán al usuario a las instrucciones de instalación.
 * - En cuanto añadas una URL válida (https://...), todos los botones de
 *   descarga/acceso de la web se activarán automáticamente.
 */
export const SITE_CONFIG = {
  appName: 'ArixuMusic',
  tagline: 'El reproductor musical comunitario de ImArixu y los Arixulitos',
  versionLabel: 'Edición Comunidad · 2026',
  catalogStats: {
    tracks: 29,
    eras: 3,
    playlists: 4,
  },

  /**
   * Enlaces de descarga y acceso por plataforma.
   * Centralizados aquí para facilitar el despliegue sin tocar el HTML ni el CSS.
   */
  downloads: {
    androidApk: {
      // Ejemplo futuro: 'https://github.com/rubenillob-dot/ArixuMusic/releases/latest/download/ArixuMusic.apk'
      url: '',
      badgePending: 'Próximamente',
      badgeReady: 'Disponible · APK',
      ctaPending: 'APK Android · Próximamente',
      ctaReady: 'Descargar APK para Android',
      subtitle: 'App nativa para Android 8.0+ con reproducción en segundo plano y controles en pantalla de bloqueo.',
      meta: 'Archivo .apk oficial · Sin registro · Sin anuncios',
      noticePending: 'El enlace directo del APK de Android se habilitará aquí muy pronto. Mientras tanto, revisa la guía de instalación paso a paso.',
    },
    iosPwa: {
      // Ejemplo futuro: 'https://rubenillob-dot.github.io/ArixuMusic/'
      url: '',
      badgePending: 'Próximamente',
      badgeReady: 'Disponible · Web / PWA',
      ctaPending: 'iOS / Web (PWA) · Próximamente',
      ctaReady: 'Abrir ArixuMusic Web (iOS y PC)',
      subtitle: 'Experiencia Web instalable como app desde Safari en iPhone/iPad o cualquier navegador en Windows y Mac.',
      meta: 'PWA instalable · Sin App Store · Privacidad 100% local',
      noticePending: 'El acceso definitivo de la Web App (PWA) para iOS, Windows y Mac se publicará aquí en breve. Consulta la guía de instalación para añadirla a tu pantalla de inicio.',
    },
  },

  /**
   * Identidad oficial y enlaces comunitarios (extraídos fielmente de ImArixuLinks.kt y AppLinks.kt).
   */
  community: {
    streamerName: 'Ariadna («Ari»)',
    streamerHandle: 'ImArixu',
    communityName: 'Arixulitos',
    location: 'Alicante, España',
    creatorCode: 'ARIXU',
    developerName: 'Rubén',
    developerHandle: '@rubenillob-dot',
    developerGithubUrl: 'https://github.com/rubenillob-dot',
    links: {
      twitch: 'https://www.twitch.tv/imarixu',
      kick: 'https://kick.com/imarixu',
      youtube: 'https://www.youtube.com/@imarixu',
      instagram: 'https://www.instagram.com/imarixu_',
      tiktok: 'https://www.tiktok.com/@imarixu_',
      discord: 'https://discord.gg/Mnnwahbtd3',
      whatsapp: 'https://www.whatsapp.com/channel/0029Vb3KBdF4inouPoFlVm1Z',
      soloto: 'https://solo.to/imarixu',
      epicGames: 'https://store.epicgames.com',
    },
  },
};
