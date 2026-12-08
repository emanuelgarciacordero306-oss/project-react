import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { PageId } from '../types/app';

interface BannerProps {
  onNavigate: (page: PageId) => void;
}

export const Banner: React.FC<BannerProps> = ({ onNavigate }) => {
  const { language } = useConfig();

  return (
    <section className="hero-banner card">
      <div>
        <h1>
          {language === 'es'
            ? 'Conexión segura y puntual en cada ruta'
            : 'Safe and punctual connection on every route'}
        </h1>
        <p>
          {language === 'es'
            ? 'Traslado de pasajeros, servicios ejecutivos y envío de encomiendas con flota verificada.'
            : 'Passenger transport, executive transfers, and parcel shipping with verified fleet.'}
        </p>
      </div>
      <div className="banner-actions">
        <button type="button" onClick={() => onNavigate('gallery')}>
          {language === 'es' ? 'Ver galería' : 'View gallery'}
        </button>
        <button type="button" onClick={() => onNavigate('registry')}>
          {language === 'es' ? 'Registrar ruta' : 'Register route'}
        </button>
      </div>
    </section>
  );
};