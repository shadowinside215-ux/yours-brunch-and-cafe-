import React, { useEffect, useState, useCallback, lazy, Suspense } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { ItemDetailModal } from './components/ItemDetailModal';
import { CafeReloadOverlay, PullToRefreshCafe } from './components/CafeReloadLoader';

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

const isBrowserReload = (): boolean => {
  if (typeof performance === 'undefined') return false;
  const navEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
  return navEntry?.type === 'reload';
};

const AppContent: React.FC = () => {
  const { currentView, setCurrentView, isLoading, refreshAllData } = useApp();
  const [showReloadSplash, setShowReloadSplash] = useState<boolean>(() => isBrowserReload());

  // Dismiss the café reload overlay swiftly after an explicit reload or refresh finishes
  useEffect(() => {
    if (isLoading) {
      setShowReloadSplash(true);
      return;
    }
    if (!showReloadSplash) return;
    const timer = window.setTimeout(() => {
      setShowReloadSplash(false);
    }, 520);
    return () => window.clearTimeout(timer);
  }, [isLoading, showReloadSplash]);

  // Show the café reload icon immediately when the visitor triggers browser reload (F5 / Cmd+R / beforeunload)
  useEffect(() => {
    const handleBeforeUnload = () => {
      setShowReloadSplash(true);
    };
    const handleReloadShortcut = (e: KeyboardEvent) => {
      const isReloadKey =
        e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r');
      if (isReloadKey) {
        setShowReloadSplash(true);
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('keydown', handleReloadShortcut);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('keydown', handleReloadShortcut);
    };
  }, []);

  const handlePullReload = useCallback(() => {
    setShowReloadSplash(true);
    void refreshAllData();
  }, [refreshAllData]);

  // Hidden keyboard trigger for admin dashboard: Ctrl+Shift+A or Cmd+Shift+A
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setCurrentView(currentView === 'admin' ? 'public' : 'admin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentView, setCurrentView]);

  if (currentView === 'admin') {
    return (
      <>
        <CafeReloadOverlay visible={showReloadSplash} />
        <Suspense fallback={<CafeReloadOverlay visible />}>
          <AdminDashboard />
        </Suspense>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#1A110C] text-[#FAF4EB] flex flex-col selection:bg-[#C26A3E] selection:text-[#FAF6F0]">
      <CafeReloadOverlay visible={showReloadSplash} />
      <PullToRefreshCafe onTriggerReload={handlePullReload} />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MenuSection />
        <AboutSection />
        <ReviewsSection />
        <LocationContact />
      </main>
      <Footer />
      <ItemDetailModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
