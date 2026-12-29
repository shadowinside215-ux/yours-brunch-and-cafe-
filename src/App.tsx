import React, { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationContact } from './components/LocationContact';
import { Footer } from './components/Footer';
import { ItemDetailModal } from './components/ItemDetailModal';
import { AdminDashboard } from './components/AdminDashboard';

const AppContent: React.FC = () => {
  const { currentView, setCurrentView, isLoading } = useApp();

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#1A110C] flex flex-col items-center justify-center p-6 text-center">
        <p className="font-serif text-3xl font-semibold text-[#E8CF9C] brass-text-glow">
          Yours Brunch
        </p>
        <p className="text-xs text-[#CFC2B2] mt-2">Salé El Jadida, Morocco</p>
      </div>
    );
  }

  if (currentView === 'admin') {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-[#1A110C] text-[#FAF4EB] flex flex-col selection:bg-[#C26A3E] selection:text-[#FAF6F0]">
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
