import React from 'react';
import { useConfig } from '../context/ConfigContext';

export const LocationMap: React.FC = () => {
  const { language } = useConfig();

  const mapQuery = encodeURIComponent('Terminal de Buses Potosi Bolivia');
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=-65.775%2C-19.595%2C-65.735%2C-19.565&layer=mapnik&marker=-19.580%2C-65.755`;

  return (
    <section className="location-section card">
      <h2>
        {language === 'es'
          ? 'Ubicación de la Empresa / Terminal de Referencia'
          : 'Company / Reference Terminal Location'}
      </h2>
      <p className="location-desc">
        {language === 'es'
          ? 'Base operativa central de atención al pasajero y despacho de unidades.'
          : 'Central operational base for passenger service and vehicle dispatch.'}
      </p>

      <div className="map-container">
        <iframe
          title={language === 'es' ? 'Mapa de ubicación' : 'Location map'}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <p className="map-link-note">
        <a
          href={`https://www.openstreetmap.org/search?query=${mapQuery}`}
          target="_blank"
          rel="noreferrer"
        >
          {language === 'es'
            ? 'Abrir mapa ampliado en OpenStreetMap'
            : 'Open full map on OpenStreetMap'}
        </a>
      </p>
    </section>
  );
};