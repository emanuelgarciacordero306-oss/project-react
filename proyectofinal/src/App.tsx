import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { FleetGalleryPage } from './pages/FleetGalleryPage';
import { RoutesRegistryPage } from './pages/RoutesRegistryPage';
import { LiveApiPage } from './pages/LiveApiPage';
import { AboutLocationPage } from './pages/AboutLocationPage';
import { initialTransports } from './data/initialTransports';
import { PageId, TransportItem } from './types/app';

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [transports, setTransports] = useState<TransportItem[]>(() => {
    try {
      const saved = localStorage.getItem('transportRoutes');
      if (!saved) return initialTransports;

      const parsed: unknown = JSON.parse(saved);
      return Array.isArray(parsed) ? (parsed as TransportItem[]) : initialTransports;
    } catch {
      return initialTransports;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('transportRoutes', JSON.stringify(transports));
    } catch {
      return;
    }
  }, [transports]);

  const handleAddTransport = (newItem: TransportItem) => {
    setTransports((prev) => [newItem, ...prev]);
  };

  const handleDeleteTransport = (id: string) => {
    setTransports((prev) => prev.filter((item) => item.id !== id));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'gallery':
        return <FleetGalleryPage />;
      case 'registry':
        return (
          <RoutesRegistryPage
            transports={transports}
            onAddTransport={handleAddTransport}
            onDeleteTransport={handleDeleteTransport}
          />
        );
      case 'api':
        return <LiveApiPage />;
      case 'location':
        return <AboutLocationPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app-wrapper">
      <Header currentPage={currentPage} onSelectPage={setCurrentPage} />
      <main className="main-content">{renderPage()}</main>
      <Footer />
    </div>
  );
};

export default App;