import React from 'react';
import { useConfig } from '../context/ConfigContext';

export const SpecialInfoSection: React.FC = () => {
  const { language } = useConfig();

  return (
    <section className="special-info card">
      <h2>
        {language === 'es'
          ? 'Información Especial de Servicio'
          : 'Special Service Information'}
      </h2>
      <ul>
        <li>
          {language === 'es'
            ? 'Revisión técnica preventiva en todas las unidades antes de cada salida.'
            : 'Preventive technical inspection on all units before every departure.'}
        </li>
        <li>
          {language === 'es'
            ? 'Atención continua y seguimiento de rutas en tiempo real.'
            : 'Continuous support and real-time route tracking.'}
        </li>
        <li>
          {language === 'es'
            ? 'Descuentos para estudiantes, adultos mayores y viajes de ida y vuelta.'
            : 'Discounts for students, seniors, and round-trip tickets.'}
        </li>
      </ul>
    </section>
  );
};