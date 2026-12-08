import React from 'react';
import { useConfig } from '../context/ConfigContext';
import {
  ColorTheme,
  FontFamilyOption,
  FontSizeOption,
  Language,
} from '../types/app';

export const AccessibilityBar: React.FC = () => {
  const {
    language,
    setLanguage,
    colorTheme,
    setColorTheme,
    fontSize,
    setFontSize,
    fontFamily,
    setFontFamily,
  } = useConfig();

  return (
    <div className="accessibility-bar">
      <label>
        {language === 'es' ? 'Idioma:' : 'Language:'}{' '}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value as Language)}
        >
          <option value="es">Español</option>
          <option value="en">English</option>
        </select>
      </label>

      <label>
        {language === 'es' ? 'Colores:' : 'Colors:'}{' '}
        <select
          value={colorTheme}
          onChange={(e) => setColorTheme(e.target.value as ColorTheme)}
        >
          <option value="ocean">
            {language === 'es' ? 'Océano' : 'Ocean'}
          </option>
          <option value="forest">
            {language === 'es' ? 'Bosque' : 'Forest'}
          </option>
          <option value="sunset">
            {language === 'es' ? 'Atardecer' : 'Sunset'}
          </option>
        </select>
      </label>

      <label>
        {language === 'es' ? 'Tamaño:' : 'Font size:'}{' '}
        <select
          value={fontSize}
          onChange={(e) => setFontSize(e.target.value as FontSizeOption)}
        >
          <option value="pequeno">
            {language === 'es' ? 'Pequeño' : 'Small'}
          </option>
          <option value="medio">
            {language === 'es' ? 'Medio' : 'Medium'}
          </option>
          <option value="normal">
            {language === 'es' ? 'Normal' : 'Normal'}
          </option>
          <option value="grande">
            {language === 'es' ? 'Grande' : 'Large'}
          </option>
          <option value="extragrande">
            {language === 'es' ? 'Extragrande' : 'Extra Large'}
          </option>
        </select>
      </label>

      <label>
        {language === 'es' ? 'Letra:' : 'Font:'}{' '}
        <select
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value as FontFamilyOption)}
        >
          <option value="sans">Sans-serif</option>
          <option value="serif">Serif</option>
          <option value="mono">Monospace</option>
        </select>
      </label>
    </div>
  );
};