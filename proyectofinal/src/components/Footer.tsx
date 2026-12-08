import React from 'react';
import { useConfig } from '../context/ConfigContext';

export const Footer: React.FC = () => {
  const { language } = useConfig();

  return (
    <footer className="site-footer">
      <p>
        {language === 'es'
          ? '© 2026 Servicios de Transporte Andina — Movilidad segura y puntual.'
          : '© 2026 Andina Transport Services — Safe and punctual mobility.'}
      </p>
    </footer>
  );
};