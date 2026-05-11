import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Activities() {
  const { language, t } = useLanguage();
  const { activities, services } = content;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-temple-600 to-temple-800 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-1 mb-4">
            {language === 'gu' ? activities.titleGu : activities.titleEn}
          </h1>
          <p className="text-xl text-temple-100">
            {language === 'gu' ? activities.descriptionGu : activities.descriptionEn}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="heading-2 mb-4 text-temple-700 dark:text-temple-300">
                  {language === 'gu' ? service.titleGu : service.titleEn}
                </h3>
                <p className="text-lg text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
                  {language === 'gu' ? service.descriptionGu : service.descriptionEn}
                </p>

                {/* Additional Details */}
                <div className="bg-white dark:bg-slate-900 rounded-lg p-4 mt-6">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {language === 'gu'
                      ? 'આ સેવા આપણી સમાજ સેવા પ્રતિશ્રુતિનો મુખ્ય ભાગ છે।'
                      : 'This service is a key part of our community commitment.'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center mb-12 text-temple-700 dark:text-temple-300">
            {language === 'gu' ? 'આપણો પ્રભાવ' : 'Our Impact'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '1000+', label: language === 'gu' ? 'દૈનિક ભોજન' : 'Daily Meals' },
              { number: '500+', label: language === 'gu' ? 'ગાયો' : 'Sacred Cows' },
              { number: '2000+', label: language === 'gu' ? 'વિદ્યાર્થીઓ' : 'Students' },
              { number: '2-3L', label: language === 'gu' ? 'વાર્ષિક દર્શનાર્થીઓ' : 'Annual Visitors' },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl p-8 text-center card-shadow">
                <div className="text-4xl font-bold text-temple-600 dark:text-temple-400 mb-2">
                  {stat.number}
                </div>
                <p className="text-slate-600 dark:text-slate-400 font-semibold">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-temple-600 to-temple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">
            {language === 'gu' ? 'આપણી સેવાઓમાં ફાળો આપો' : 'Support Our Services'}
          </h2>
          <p className="text-lg mb-8 text-temple-100">
            {language === 'gu'
              ? 'આપણું દાન આ બધી સેવાઓને ચાલુ રાખવામાં મદદ કરે છે।'
              : 'Your donation helps us continue all these services.'}
          </p>
          <button className="btn-primary text-lg px-8 py-4">
            {language === 'gu' ? 'હવે દાન કરો' : 'Donate Now'}
          </button>
        </div>
      </section>
    </div>
  );
}
