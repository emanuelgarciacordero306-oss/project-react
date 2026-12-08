import React from 'react';
import { useConfig } from '../context/ConfigContext';
import { PageId } from '../types/app';
import { NavMenu } from './NavMenu';
import { AccessibilityBar } from './AccessibilityBar';

interface HeaderProps {
  currentPage: PageId;
  onSelectPage: (page: PageId) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onSelectPage }) => {
  const { language } = useConfig();

  return (
    <header className="site-header">
      <div className="header-top">
        <div className="brand">
          <strong>
            {language === 'es'
              ? 'Servicios de Transporte Andina'
              : 'Andina Transport Services'}
          </strong>
        </div>
        <AccessibilityBar />
      </div>
      <NavMenu currentPage={currentPage} onSelectPage={onSelectPage} />
    </header>
  );
};