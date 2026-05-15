import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content, navigation } from '../data/content';

export default function Footer() {
  const { language, t } = useLanguage();
  const { temple, contact } = content;

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-temple-600 to-temple-700 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 36 36" width="20" height="20" fill="none" aria-label="Temple logo">
                  <path d="M18 4 L22 10 L28 10 L24 15 L26 22 L18 18 L10 22 L12 15 L8 10 L14 10 Z" fill="white" opacity="0.9"/>
                  <rect x="14" y="26" width="8" height="6" rx="1" fill="white" opacity="0.85"/>
                  <rect x="6" y="32" width="24" height="2" rx="1" fill="white"/>
                </svg>
              </div>
              <div>
                <h3 className="font-bold text-gold-400 leading-none">{t('શ્રી વડવાળા', 'Shri Vadwala')}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{t('મંદિર દુધરેજ ધામ', 'Mandir Dudhrej Dham')}</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              {t('પાંચસો વર્ષનો આધ્યાત્મિક વારસો અને સમાજ સેવા', '500 years of spiritual heritage and community service')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-gold-400">{t('ઝડપી લિંક', 'Quick Links')}</h4>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `text-sm transition-colors ${
                        isActive ? 'text-gold-300 font-medium' : 'text-slate-400 hover:text-gold-300'
                      }`
                    }
                  >
                    {language === 'gu' ? item.labelGu : item.labelEn}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-gold-400">{t('સંપર્ક', 'Contact')}</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-slate-400">
                  <a href={`tel:${contact.phone1.replace(/\s/g,'')}`} className="hover:text-gold-300 transition-colors block">{contact.phone1}</a>
                  <a href={`tel:${contact.phone2.replace(/\s/g,'')}`} className="hover:text-gold-300 transition-colors block">{contact.phone2}</a>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <a href={`mailto:${contact.email}`} className="text-sm text-slate-400 hover:text-gold-300 transition-colors break-all">{contact.email}</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-slate-400">{language === 'gu' ? temple.location : temple.locationEn}</p>
              </div>
            </div>
          </div>

          {/* Donate */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-gold-400">{t('સહાય', 'Support Us')}</h4>
            <Link to="/donate" className="inline-flex items-center gap-2 px-5 py-2.5 bg-temple-600 hover:bg-temple-700 rounded-xl font-semibold text-sm text-white transition-colors mb-4">
              🙏 {t('દાન કરો', 'Donate Now')}
            </Link>
            {contact.website && (
              <a href={contact.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm text-slate-400 hover:text-gold-300 transition-colors mt-3">
                <ExternalLink className="w-3.5 h-3.5" />
                {t('વેબસાઈટ', 'Website')}
              </a>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm text-center md:text-left">
              {t(
                '© ૨૦૨૬ શ્રી વડવાળા મંદિર દુધરેજ ધામ. બધા અધિકાર આરક્ષિત.',
                '© 2026 Shri Vadwala Mandir Dudhrej Dham. All rights reserved.'
              )}
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
              <Link to="/contact" className="hover:text-gold-300 transition-colors">{t('સંપર્ક', 'Contact')}</Link>
              <Link to="/donate" className="hover:text-gold-300 transition-colors">{t('દાન', 'Donate')}</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
