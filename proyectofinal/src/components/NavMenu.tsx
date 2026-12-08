import React, { useState } from 'react';
import { useConfig } from '../context/ConfigContext';
import { PageId } from '../types/app';

interface NavMenuProps {
  currentPage: PageId;
  onSelectPage: (page: PageId) => void;
}

const navItems: { id: PageId; es: string; en: string }[] = [
  { id: 'home', es: 'Inicio', en: 'Home' },
  { id: 'gallery', es: 'Galería', en: 'Gallery' },
  { id: 'registry', es: 'Rutas y Registro', en: 'Routes & Registry' },
  { id: 'api', es: 'API Transporte', en: 'Transport API' },
  { id: 'location', es: 'Ubicación', en: 'Location' },
];

export const NavMenu: React.FC<NavMenuProps> = ({ currentPage, onSelectPage }) => {
  const { language } = useConfig();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    onSelectPage(page);
    setMenuOpen(false);
  };

  return (
    <nav className="nav-menu" aria-label="Menú principal">
      <button
        type="button"
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen
          ? language === 'es'
            ? 'Cerrar menú ✕'
            : 'Close menu ✕'
          : language === 'es'
          ? 'Menú ☰'
          : 'Menu ☰'}
      </button>

      <ul
        id="primary-navigation"
        className={`nav-list ${menuOpen ? 'open' : ''}`}
      >
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={`nav-link ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => handleSelect(item.id)}
            >
              {language === 'es' ? item.es : item.en}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};