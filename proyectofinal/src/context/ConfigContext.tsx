import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ColorTheme,
  FontFamilyOption,
  FontSizeOption,
  Language,
} from '../types/app';

interface ConfigContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;
  fontSize: FontSizeOption;
  setFontSize: (size: FontSizeOption) => void;
  fontFamily: FontFamilyOption;
  setFontFamily: (font: FontFamilyOption) => void;
}

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<Language>('es');
  const [colorTheme, setColorTheme] = useState<ColorTheme>('ocean');
  const [fontSize, setFontSize] = useState<FontSizeOption>('normal');
  const [fontFamily, setFontFamily] = useState<FontFamilyOption>('sans');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', colorTheme);
  }, [colorTheme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-size', fontSize);
  }, [fontSize]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-family', fontFamily);
  }, [fontFamily]);

  return (
    <ConfigContext.Provider
      value={{
        language,
        setLanguage,
        colorTheme,
        setColorTheme,
        fontSize,
        setFontSize,
        fontFamily,
        setFontFamily,
      }}
    >
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = (): ConfigContextType => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig debe usarse dentro de un ConfigProvider');
  }
  return context;
};