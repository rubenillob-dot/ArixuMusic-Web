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
  versionLabel: 'Edición Comunidad · 2027',
  catalogStats: {
    tracks: 42,
    eras: 4,
    playlists: 5,
  },

  /**
   * Enlaces de descarga y acceso por plataforma.
   * Centralizados aquí para facilitar el despliegue sin tocar el HTML ni el CSS.
   */
  downloads: {
    androidApk: {
      url: './downloads/ArixuMusic-latest.apk',
      fileName: 'ArixuMusic-v1.0.0.apk',
      version: 'v1.0.0',
      sizeLabel: '5.1 MB',
      sha256: '83d839b95bc20b41c44b617c0b071fe8afb80907d3d30e754bdecc514c6d1cd0',
      badgePending: 'Próximamente',
      badgeReady: 'Disponible · v1.0.0',
      ctaPending: 'APK Android · Próximamente',
      ctaReady: 'Descargar APK v1.0.0 (5.1 MB)',
      subtitle: 'App nativa para Android 7.0+ con audio en segundo plano.',
      meta: 'v1.0.0 · 5.1 MB · APK firmado · Gratis · Sin anuncios',
      noticePending: 'El APK estará disponible muy pronto. Consulta la guía de instalación.',
    },
    iosPwa: {
      // Ejemplo futuro: 'https://rubenillob-dot.github.io/ArixuMusic/'
      url: '',
      badgePending: 'Próximamente',
      badgeReady: 'Disponible · Web / PWA',
      ctaPending: 'iOS / Web (PWA) · Próximamente',
      ctaReady: 'Abrir ArixuMusic Web (iOS y PC)',
      subtitle: 'Web App instalable en iPhone, iPad, Windows y Mac.',
      meta: 'Web PWA · Sin cuentas · 100% local',
      noticePending: 'La Web App (PWA) estará disponible muy pronto. Consulta la guía de instalación.',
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
