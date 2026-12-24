import { SITE_CONFIG as RAW_SITE_CONFIG } from '../../config/site-config.js';

export interface DownloadPlatformConfig {
  url: string;
  fileName?: string;
  version?: string;
  sizeLabel?: string;
  sha256?: string;
  badgePending: string;
  badgeReady: string;
  ctaPending: string;
  ctaReady: string;
  subtitle: string;
  meta: string;
  noticePending: string;
}

export interface SiteConfig {
  appName: string;
  tagline: string;
  versionLabel: string;
  catalogStats: {
    tracks: number;
    eras: number;
    playlists: number;
  };
  downloads: {
    androidApk: DownloadPlatformConfig;
    iosPwa: DownloadPlatformConfig;
  };
  community: {
    streamerName: string;
    streamerHandle: string;
    communityName: string;
    location: string;
    creatorCode: string;
    developerName: string;
    developerHandle: string;
    developerGithubUrl: string;
    links: {
      twitch: string;
      kick: string;
      youtube: string;
      instagram: string;
      tiktok: string;
      discord: string;
      whatsapp: string;
      soloto: string;
      epicGames: string;
    };
  };
}

export const SITE_CONFIG: SiteConfig = RAW_SITE_CONFIG;
