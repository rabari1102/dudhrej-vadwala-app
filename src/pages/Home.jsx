import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Users, BookOpen, Flame, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Home() {
  const { language, t } = useLanguage();
  const { hero, about, services, festivals, donation, contact, temple } = content;

  return (
    <div className="min-h-screen">

      {/* ── Hero Section ───────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-temple-700 via-temple-600 to-temple-800 text-white">
        {/* decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white opacity-5 pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-gold-400 opacity-10 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="animate-fadeInUp">
              {/* badge */}
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-sm font-medium mb-6 border border-white/20">
                <span className="text-gold-300">✦</span>
                {t('500+ વર્ષ જૂનો આધ્યાત્મિક ધામ', '500+ Years of Spiritual Heritage')}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-5 leading-tight">
                {language === 'gu' ? hero.titleGu : hero.titleEn}
              </h1>
              <p className="text-xl md:text-2xl mb-3 text-temple-100 font-medium">
                {language === 'gu' ? hero.subtitleGu : hero.subtitleEn}
              </p>
              <p className="text-base mb-8 text-temple-200 leading-relaxed max-w-lg">
                {language === 'gu' ? hero.descriptionGu : hero.descriptionEn}
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/donate" className="btn-primary inline-flex items-center justify-center gap-2 text-base px-7 py-3.5">
                  <Heart className="w-5 h-5" />
                  {t('દાન કરો', 'Make Donation')}
                </Link>
                <Link to="/history" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border-2 border-white/60 text-white font-semibold hover:bg-white/15 transition-colors text-base">
                  {t('ઇતિહાસ', 'Our History')} <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Hero info card */}
            <div className="hidden md:block animate-fadeIn">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 shadow-2xl">
                <div className="text-center mb-6">
                  <div className="text-6xl mb-3">🕉️</div>
                  <h2 className="text-xl font-bold text-white">{language === 'gu' ? temple.nameGu : temple.nameEn}</h2>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3 text-temple-100">
                    <MapPin className="w-4 h-4 text-gold-300 flex-shrink-0 mt-0.5" />
                    <span>{language === 'gu' ? temple.location : temple.locationEn}</span>
                  </div>
                  <div className="flex items-center gap-3 text-temple-100">
                    <Phone className="w-4 h-4 text-gold-300 flex-shrink-0" />
                    <span>{contact.phone1} / {contact.phone2}</span>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[['1000+', t('ભોજન/દિવસ', 'Meals/Day')], ['500+', t('વર્ષ', 'Years')], ['2', t('ગૌશાળા', 'Gaushalas')]].map(([num, label]) => (
                    <div key={label} className="bg-white/10 rounded-xl py-3 px-2">
                      <div className="text-xl font-bold text-gold-300">{num}</div>
                      <div className="text-xs text-temple-200 mt-0.5">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── About Section ───────────────────────── */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="relative w-full h-80 bg-gradient-to-br from-temple-100 to-gold-100 dark:from-temple-900/40 dark:to-gold-900/40 rounded-2xl shadow-lg overflow-hidden flex items-center justify-center border border-temple-200 dark:border-temple-800">
                <div className="text-center px-8">
                  <div className="text-7xl mb-4">🕌</div>
                  <p className="text-temple-700 dark:text-temple-300 font-semibold text-lg">{language === 'gu' ? temple.nameGu : temple.nameEn}</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">{language === 'gu' ? temple.location : temple.locationEn}</p>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2">
              <span className="text-sm font-semibold text-temple-600 dark:text-temple-400 uppercase tracking-wider">{t('આપણા વિશે', 'About Us')}</span>
              <h2 className="heading-2 mt-2 mb-5 text-slate-900 dark:text-white">
                {language === 'gu' ? about.titleGu : about.titleEn}
              </h2>
              <p className="body-text text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                {language === 'gu' ? about.descriptionGu : about.descriptionEn}
              </p>
              <Link to="/history" className="btn-primary inline-flex items-center gap-2">
                {t('સંપૂર્ણ ઇતિહાસ', 'Full History')} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services Section ─────────────────────── */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-temple-600 dark:text-temple-400 uppercase tracking-wider">{t('સેવા', 'Services')}</span>
            <h2 className="heading-2 mt-2 mb-3 text-slate-900 dark:text-white">
              {t('આપણી સેવાઓ', 'Our Services')}
            </h2>
            <p className="text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
              {t('સમાજ, ધર્મ અને શિક્ષા માટે આપણી પ્રતિબદ્ધતા', 'Our commitment to society, spirituality and education')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl p-6 card-shadow border border-slate-100 dark:border-slate-700 hover:border-temple-200 dark:hover:border-temple-700 transition-all animate-fadeInUp">
                <div className="text-4xl mb-4 w-14 h-14 flex items-center justify-center bg-temple-50 dark:bg-temple-950 rounded-xl">{service.icon}</div>
                <h3 className="text-lg font-bold mb-2 text-temple-700 dark:text-temple-300">
                  {language === 'gu' ? service.titleGu : service.titleEn}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {language === 'gu' ? service.descriptionGu : service.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Festivals Preview ───────────────────── */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold text-temple-600 dark:text-temple-400 uppercase tracking-wider">{t('ઉત્સવ', 'Festivals')}</span>
            <h2 className="heading-2 mt-2 mb-3 text-slate-900 dark:text-white">
              {t('મુખ્ય ઉત્સવ', 'Major Festivals')}
            </h2>
            <p className="text-base text-slate-500 dark:text-slate-400">
              {t('આપણે દર વર્ષે આ પવિત્ર પર્વ ઉજવીએ છીએ', 'We celebrate these sacred festivals every year')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {festivals.slice(0, 4).map((festival, idx) => (
              <div key={idx} className="bg-gradient-to-br from-temple-50 to-gold-50 dark:from-slate-800 dark:to-slate-800 rounded-2xl p-5 border border-temple-100 dark:border-temple-800 hover:shadow-md transition-shadow">
                <Flame className="w-7 h-7 text-temple-600 dark:text-temple-400 mb-3" />
                <h3 className="font-bold text-temple-700 dark:text-temple-300 mb-1">
                  {language === 'gu' ? festival.titleGu : festival.titleEn}
                </h3>
                <p className="text-xs text-gold-600 dark:text-gold-400 font-medium mb-2">
                  {language === 'gu' ? festival.dateGu : festival.dateEn}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {language === 'gu' ? festival.descriptionGu : festival.descriptionEn}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/festivals" className="btn-primary inline-flex items-center gap-2">
              {t('બધા ઉત્સવ', 'All Festivals')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Gallery Preview ─────────────────────── */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-sm font-semibold text-temple-600 dark:text-temple-400 uppercase tracking-wider">{t('ગેલેરી', 'Gallery')}</span>
            <h2 className="heading-2 mt-2 text-slate-900 dark:text-white">{t('ફોટો ગેલેરી', 'Photo Gallery')}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {['🛕', '🙏', '🕉️'].map((emoji, i) => (
              <div key={i} className="relative h-48 md:h-64 bg-gradient-to-br from-temple-100 to-gold-100 dark:from-temple-900/50 dark:to-gold-900/30 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-temple-100 dark:border-temple-800 flex items-center justify-center group cursor-pointer">
                <div className="text-center">
                  <div className="text-5xl mb-2 group-hover:scale-110 transition-transform duration-300">{emoji}</div>
                  <p className="text-xs text-temple-600 dark:text-temple-400 font-medium">{t('ક્લિક કરો', 'Click to view')}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/gallery" className="btn-primary inline-flex items-center gap-2">
              {t('સંપૂર્ણ ગેલેરી', 'Full Gallery')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Donation CTA ─────────────────────────── */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-temple-700 to-temple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)', backgroundSize: '40px 40px'}} />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-14 h-14 mx-auto mb-5 text-gold-300" />
          <h2 className="heading-2 mb-4 text-white">
            {t('આપણું દાન આપણી સેવાને શક્તિ આપે છે', 'Your donation empowers our service')}
          </h2>
          <p className="text-base mb-8 text-temple-100 max-w-2xl mx-auto">
            {language === 'gu'
              ? 'અન્નક્ષેત્ર, ગૌશાળા, શિક્ષા અને સમાજ સેવા માટે આપણું સમર્થન કરો।'
              : 'Support our langar, gaushala, education and community service initiatives.'}
          </p>
          <Link to="/donate" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-temple-700 rounded-xl font-bold text-lg hover:bg-gold-50 transition-colors shadow-lg hover:shadow-xl">
            <Heart className="w-5 h-5" />
            {t('હવે દાન કરો', 'Donate Now')}
          </Link>
        </div>
      </section>

      {/* ── Contact CTA ──────────────────────────── */}
      <section className="py-16 md:py-20 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-200 dark:border-slate-700 text-center">
            <Users className="w-12 h-12 mx-auto mb-4 text-temple-600 dark:text-temple-400" />
            <h2 className="heading-2 mb-3 text-slate-900 dark:text-white">
              {t('આપણા સાથે જોડાઓ', 'Get in Touch')}
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400 mb-6 max-w-lg mx-auto">
              {language === 'gu'
                ? 'કોઈ પણ પ્રશ્ન અથવા સૂચનો માટે આપણો સંપર્ક કરો।'
                : 'Contact us for any questions or suggestions.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                {t('સંપર્ક ફોર્મ', 'Contact Form')} <ArrowRight className="w-4 h-4" />
              </Link>
              <a href={`tel:${contact.phone1.replace(/\s/g,'')}`} className="btn-outline inline-flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                {contact.phone1}
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
