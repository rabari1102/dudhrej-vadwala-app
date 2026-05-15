import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('gu'); // Default Gujarati
  const [isDark, setIsDark] = useState(false);

  // On mount: read preferences safely (localStorage can fail in some envs)
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('language');
      if (savedLang) setLanguage(savedLang);

      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        setIsDark(savedTheme === 'dark');
      } else {
        setIsDark(window.matchMedia('(prefers-color-scheme: dark)').matches);
      }
    } catch (e) {
      // localStorage blocked (sandboxed iframe etc.) — use defaults
    }
  }, []);

  // Apply dark class to <html>
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch (e) {}
  }, [isDark]);

  // Persist language
  useEffect(() => {
    try {
      localStorage.setItem('language', language);
    } catch (e) {}
  }, [language]);

  const toggleLanguage = () => setLanguage(prev => prev === 'gu' ? 'en' : 'gu');
  const toggleTheme = () => setIsDark(prev => !prev);
  const t = (guText, enText) => language === 'gu' ? guText : enText;

  return (
    <LanguageContext.Provider value={{ language, isDark, toggleLanguage, toggleTheme, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
