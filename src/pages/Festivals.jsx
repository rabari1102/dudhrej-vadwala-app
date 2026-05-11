import React from 'react';
import { Flame, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Festivals() {
  const { language, t } = useLanguage();
  const { festivals } = content;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-temple-600 to-temple-800 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-1 mb-4">
            {language === 'gu' ? 'મુખ્ય ઉત્સવ' : 'Major Festivals'}
          </h1>
          <p className="text-xl text-temple-100">
            {language === 'gu'
              ? 'આપણે દર વર્ષે આ પવિત્ર પર્વ ઉજવીએ છીએ'
              : 'We celebrate these sacred festivals every year'}
          </p>
        </div>
      </section>

      {/* Festivals Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {festivals.map((festival, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-temple-50 to-gold-50 dark:from-temple-900 dark:to-gold-900 rounded-xl p-8 border-2 border-temple-200 dark:border-temple-700 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <Flame className="w-10 h-10 text-temple-600 dark:text-temple-400" />
                  <Calendar className="w-6 h-6 text-gold-600 dark:text-gold-400" />
                </div>

                <h3 className="heading-2 mb-2 text-temple-700 dark:text-temple-300">
                  {language === 'gu' ? festival.titleGu : festival.titleEn}
                </h3>

                <div className="bg-white dark:bg-slate-800 rounded-lg p-3 mb-4">
                  <p className="text-sm font-semibold text-temple-600 dark:text-temple-400">
                    {language === 'gu' ? festival.dateGu : festival.dateEn}
                  </p>
                </div>

                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
                  {language === 'gu' ? festival.descriptionGu : festival.descriptionEn}
                </p>

                {/* Festival Details */}
                <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <p className="flex items-center">
                    <span className="text-temple-600 dark:text-temple-400 mr-2">✓</span>
                    {language === 'gu' ? 'લાખો દર્શનાર્થીઓ' : 'Millions of devotees'}
                  </p>
                  <p className="flex items-center">
                    <span className="text-temple-600 dark:text-temple-400 mr-2">✓</span>
                    {language === 'gu' ? 'ખાસ ભોજન અને આરતી' : 'Special meals and aarti'}
                  </p>
                  <p className="flex items-center">
                    <span className="text-temple-600 dark:text-temple-400 mr-2">✓</span>
                    {language === 'gu' ? 'આતિથ્ય સેવા' : 'Hospitality services'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Festival Highlights */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center mb-12 text-temple-700 dark:text-temple-300">
            {language === 'gu' ? 'ઉત્સવ હાઇલાઇટ્સ' : 'Festival Highlights'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                titleGu: 'જન્માષ્ટમી',
                titleEn: 'Janmashtami',
                descGu: 'ભગવાન શ્રી કૃષ્ણના જન્મનો ઉત્સવ જ્યાં ૨ થી ૩ લાખ શ્રધ્ધાળુઓ દર્શનાર્થે આવે છે.',
                descEn: 'Celebration of Lord Krishna\'s birth with 2-3 lakh devotees.',
                icon: '🎉',
              },
              {
                titleGu: 'દિપાવલી',
                titleEn: 'Diwali',
                descGu: 'પ્રકાશનો પર્વ જ્યાં મંદિર દીપોથી સુશોભિત થાય છે અને આતિશબાજી કરવામાં આવે છે.',
                descEn: 'Festival of lights with temple illumination and celebrations.',
                icon: '💡',
              },
              {
                titleGu: 'હોળી-ધૂળેટી',
                titleEn: 'Holi-Dhuleti',
                descGu: 'રંગોનો પર્વ અને પ્રેમનો ઉત્સવ જ્યાં દર્શનાર્થીઓ રંગ ખેલે છે.',
                descEn: 'Festival of colors celebrating love and joy.',
                icon: '🎨',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl p-8 card-shadow">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="heading-3 mb-3 text-temple-700 dark:text-temple-300">
                  {language === 'gu' ? item.titleGu : item.titleEn}
                </h3>
                <p className="text-slate-700 dark:text-slate-300">
                  {language === 'gu' ? item.descGu : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mahakumbh Section */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-temple-100 to-gold-100 dark:from-temple-900 dark:to-gold-900 rounded-xl p-8 md:p-12">
            <h2 className="heading-2 mb-4 text-temple-700 dark:text-temple-300">
              {language === 'gu' ? 'મહાકુંભ સેવા' : 'Mahakumbh Service'}
            </h2>
            <p className="text-lg text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
              {language === 'gu'
                ? 'બાર બાર વર્ષે આવતા મહાકુંભ પર્વમાં (ઉજ્જૈન, નાસિક, પ્રયાગરાજ, હરિદ્વાર) આપણે અન્નક્ષેત્ર ચલાવીને લક્ષો દર્શનાર્થીઓને ભોજન પ્રસાદ આપીએ છીએ।'
                : 'During the Mahakumbh festivals held every 12 years (Ujjain, Nashik, Prayagraj, Haridwar), we run langar services providing meals to millions of devotees.'}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['ઉજ્જૈન', 'નાસિક', 'પ્રયાગરાજ', 'હરિદ્વાર'].map((city, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-800 rounded-lg p-4 text-center">
                  <p className="font-semibold text-temple-700 dark:text-temple-300">
                    {language === 'gu' ? city : ['Ujjain', 'Nashik', 'Prayagraj', 'Haridwar'][idx]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
