import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from '@/components/sections/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutScrollSection } from '@/components/sections/AboutScrollSection';
import { BrandMonumentSection } from '@/components/sections/BrandMonumentSection';
import { ScreensGallerySection } from '@/components/sections/ScreensGallerySection';
import { FinalCtaFooter } from '@/components/sections/FinalCtaFooter';
import { Toast } from '@/components/ui/Toast';
import { SITE_CONFIG } from '@/config/siteConfig';

export function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }, []);

  const handlePendingDownload = useCallback(
    (_platform: 'android' | 'ios', notice: string) => {
      showToast(notice);
    },
    [showToast]
  );

  const handleCopyCreatorCode = useCallback(async () => {
    const code = SITE_CONFIG.community.creatorCode;
    try {
      await navigator.clipboard.writeText(code);
      showToast(`Código de creador «${code}» copiado al portapapeles.`);
    } catch {
      showToast(`Usa el código «${code}» en la tienda de Fortnite o Epic Games.`);
    }
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#4F3094] text-white">
        <Navbar />
        <main>
          <HeroSection onPendingDownload={handlePendingDownload} />
          <AboutScrollSection />
          <BrandMonumentSection />
          <ScreensGallerySection />
        </main>
        <FinalCtaFooter
          onPendingDownload={handlePendingDownload}
          onCopyCreatorCode={handleCopyCreatorCode}
        />
        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}

export default App;
