import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Footer() {
  const { language, t } = useLanguage();
  const { temple, contact } = content;

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-gold-400">
              {t('શ્રી વડવાળા', 'Shri Vadwala')}
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              {t(
                'પાંચસો વર્ષનો આધ્યાત્મિક વારસો અને સમાજ સેવા',
                '500 years of spiritual heritage and community service'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400">
              {t('ઝડપી લિંક', 'Quick Links')}
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/history" className="text-slate-300 hover:text-gold-300 transition-colors">
                  {t('ઇતિહાસ', 'History')}
                </Link>
              </li>
              <li>
                <Link to="/activities" className="text-slate-300 hover:text-gold-300 transition-colors">
                  {t('પ્રવૃતિઓ', 'Activities')}
                </Link>
              </li>
              <li>
                <Link to="/festivals" className="text-slate-300 hover:text-gold-300 transition-colors">
                  {t('ઉત્સવ', 'Festivals')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-slate-300 hover:text-gold-300 transition-colors">
                  {t('ગેલેરી', 'Gallery')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400">
              {t('સંપર્ક', 'Contact')}
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-1 text-gold-400 flex-shrink-0" />
                <div>
                  <p className="text-slate-300">{contact.phone1}</p>
                  <p className="text-slate-300">{contact.phone2}</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-1 text-gold-400 flex-shrink-0" />
                <a href={`mailto:${contact.email}`} className="text-slate-300 hover:text-gold-300 transition-colors">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 text-gold-400 flex-shrink-0" />
                <p className="text-slate-300 text-xs">{temple.location}</p>
              </div>
            </div>
          </div>

          {/* Donation & Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400">
              {t('દાન કરો', 'Donate')}
            </h4>
            <Link
              to="/donate"
              className="inline-block px-4 py-2 bg-temple-600 hover:bg-temple-700 rounded-lg font-semibold text-white transition-colors mb-4"
            >
              {t('આપણું દાન', 'Make Donation')}
            </Link>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-300 hover:text-gold-300 transition-colors" title="Facebook">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-300 hover:text-gold-300 transition-colors" title="YouTube">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              {t(
                '© ૨૦૨૬ શ્રી વડવાળા મંદિર દુધરેજધામ. બધા અધિકાર આરક્ષિત.',
                '© 2026 Shri Vadwala Mandir Dudhrejdham. All rights reserved.'
              )}
            </p>
            <div className="flex space-x-6 text-sm text-slate-400">
              <a href="#" className="hover:text-gold-300 transition-colors">
                {t('ગોપનીયતા', 'Privacy')}
              </a>
              <a href="#" className="hover:text-gold-300 transition-colors">
                {t('શરતો', 'Terms')}
              </a>
              <a href="/contact" className="hover:text-gold-300 transition-colors">
                {t('સંપર્ક', 'Contact')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
