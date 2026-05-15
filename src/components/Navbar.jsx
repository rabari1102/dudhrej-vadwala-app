import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Moon, Sun, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { navigation } from '../data/content';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, isDark, toggleLanguage, toggleTheme, t } = useLanguage();

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Add shadow when scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'text-temple-600 dark:text-temple-400 bg-temple-50 dark:bg-temple-950 font-semibold'
        : 'text-slate-700 dark:text-slate-300 hover:text-temple-600 dark:hover:text-temple-400 hover:bg-slate-100 dark:hover:bg-slate-800'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-temple-50 dark:bg-temple-950 text-temple-600 dark:text-temple-400 font-semibold'
        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
    }`;

  return (
    <nav
      className={`sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group flex-shrink-0">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-temple-600 to-temple-700 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-shadow flex-shrink-0">
              <svg viewBox="0 0 36 36" width="24" height="24" fill="none" aria-label="Temple icon">
                <path d="M18 4 L22 10 L28 10 L24 15 L26 22 L18 18 L10 22 L12 15 L8 10 L14 10 Z" fill="white" opacity="0.9"/>
                <rect x="14" y="26" width="8" height="6" rx="1" fill="white" opacity="0.85"/>
                <rect x="6" y="32" width="24" height="2" rx="1" fill="white"/>
              </svg>
            </div>
            <div className="hidden sm:block leading-tight">
              <h1 className="text-sm md:text-base font-bold text-temple-700 dark:text-temple-400 leading-none">
                {t('શ્રી વડવાળા', 'Shri Vadwala')}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t('દુધરેજ ધામ', 'Dudhrej Dham')}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={navLinkClass}
              >
                {language === 'gu' ? item.labelGu : item.labelEn}
              </NavLink>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600" />
              )}
            </button>

            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1"
              aria-label={`Switch to ${language === 'gu' ? 'English' : 'Gujarati'}`}
            >
              <Globe className="w-4 h-4 text-slate-600 dark:text-slate-400" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {language === 'gu' ? 'EN' : 'ગુ'}
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              ) : (
                <Menu className="w-5 h-5 text-slate-600 dark:text-slate-400" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 border-t border-slate-200 dark:border-slate-800 animate-slideDown">
            <div className="flex flex-col gap-1 pt-3">
              {navigation.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setIsOpen(false)}
                  className={mobileNavLinkClass}
                >
                  {language === 'gu' ? item.labelGu : item.labelEn}
                </NavLink>
              ))}
            </div>

            {/* Mobile Donate CTA */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 mt-3">
              <Link
                to="/donate"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center py-3 btn-primary rounded-lg text-sm"
              >
                🙏 {t('દાન કરો', 'Donate Now')}
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
