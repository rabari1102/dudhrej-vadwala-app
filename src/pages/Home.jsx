import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, BookOpen, Flame } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Home() {
  const { language, t } = useLanguage();
  const { hero, about, services, festivals, donation } = content;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-temple-600 to-temple-800 text-white py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                {language === 'gu' ? hero.titleGu : hero.titleEn}
              </h1>
              <p className="text-xl md:text-2xl mb-4 text-temple-100">
                {language === 'gu' ? hero.subtitleGu : hero.subtitleEn}
              </p>
              <p className="text-lg mb-8 text-temple-100 leading-relaxed">
                {language === 'gu' ? hero.descriptionGu : hero.descriptionEn}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/donate"
                  className="btn-primary inline-flex items-center justify-center"
                >
                  {t('દાન કરો', 'Make Donation')} <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  to="/contact"
                  className="btn-outline inline-flex items-center justify-center text-white border-white hover:bg-white hover:text-temple-600"
                >
                  {t('સંપર્ક કરો', 'Contact Us')}
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-full h-96 bg-gradient-to-br from-gold-300 to-gold-100 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-8xl">🙏</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="w-full h-80 bg-gradient-to-br from-temple-100 to-gold-100 dark:from-temple-900 dark:to-gold-900 rounded-2xl shadow-lg flex items-center justify-center">
                <div className="text-6xl">🕉️</div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="heading-2 mb-6 text-temple-700 dark:text-temple-300">
                {language === 'gu' ? about.titleGu : about.titleEn}
              </h2>
              <p className="body-text text-slate-700 dark:text-slate-300 mb-6">
                {language === 'gu' ? about.descriptionGu : about.descriptionEn}
              </p>
              <Link
                to="/history"
                className="btn-primary inline-flex items-center"
              >
                {t('વધુ જાણો', 'Learn More')} <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4 text-temple-700 dark:text-temple-300">
              {t('આપણી સેવાઓ', 'Our Services')}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              {t(
                'સમાજ, ધર્મ અને શિક્ષા માટે આપણી પ્રતિબદ્ધતા',
                'Our commitment to society, spirituality and education'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-xl p-8 card-shadow hover:scale-105 transition-transform"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="heading-3 mb-3 text-temple-700 dark:text-temple-300">
                  {language === 'gu' ? service.titleGu : service.titleEn}
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {language === 'gu' ? service.descriptionGu : service.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Festivals Preview */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4 text-temple-700 dark:text-temple-300">
              {t('મુખ્ય ઉત્સવ', 'Major Festivals')}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              {t(
                'આપણે દર વર્ષે આ પવિત્ર પર્વ ઉજવીએ છીએ',
                'We celebrate these sacred festivals every year'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {festivals.slice(0, 4).map((festival, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-temple-50 to-gold-50 dark:from-temple-900 dark:to-gold-900 rounded-xl p-6 border border-temple-200 dark:border-temple-700"
              >
                <Flame className="w-8 h-8 text-temple-600 dark:text-temple-400 mb-3" />
                <h3 className="heading-3 mb-2 text-temple-700 dark:text-temple-300">
                  {language === 'gu' ? festival.titleGu : festival.titleEn}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                  {language === 'gu' ? festival.dateGu : festival.dateEn}
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300">
                  {language === 'gu' ? festival.descriptionGu : festival.descriptionEn}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/festivals" className="btn-primary inline-flex items-center">
              {t('બધા ઉત્સવ જુઓ', 'View All Festivals')} <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4 text-temple-700 dark:text-temple-300">
              {t('ફોટો ગેલેરી', 'Photo Gallery')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-64 bg-gradient-to-br from-temple-200 to-gold-200 dark:from-temple-800 dark:to-gold-800 rounded-xl shadow-lg flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">📷</div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    {t('ઇમેજ ૧', 'Image 1')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/gallery" className="btn-primary inline-flex items-center">
              {t('સંપૂર્ણ ગેલેરી જુઓ', 'View Full Gallery')} <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Donation CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-temple-600 to-temple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 text-gold-300" />
          <h2 className="heading-2 mb-4">
            {t('આપણું દાન આપણી સેવાને શક્તિ આપે છે', 'Your donation empowers our service')}
          </h2>
          <p className="text-lg mb-8 text-temple-100">
            {language === 'gu'
              ? 'અન્નક્ષેત્ર, ગૌશાળા, શિક્ષા અને સમાજ સેવા માટે આપણું સમર્થન કરો।'
              : 'Support our langar, gaushala, education and community service.'}
          </p>
          <Link
            to="/donate"
            className="btn-primary inline-flex items-center text-lg px-8 py-4"
          >
            {t('હવે દાન કરો', 'Donate Now')} <Heart className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="w-16 h-16 mx-auto mb-6 text-temple-600 dark:text-temple-400" />
          <h2 className="heading-2 mb-4 text-temple-700 dark:text-temple-300">
            {t('આપણા સાથે જોડાઓ', 'Get in Touch')}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            {language === 'gu'
              ? 'કોઈ પણ પ્રશ્ન અથવા સૂચનો માટે આપણો સંપર્ક કરો।'
              : 'Contact us for any questions or suggestions.'}
          </p>
          <Link
            to="/contact"
            className="btn-primary inline-flex items-center text-lg px-8 py-4"
          >
            {t('સંપર્ક ફોર્મ', 'Contact Form')} <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
