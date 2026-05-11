import React from 'react';
import { Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Videos() {
  const { language, t } = useLanguage();
  const { videos } = content;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-temple-600 to-temple-800 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-1 mb-4">
            {language === 'gu' ? videos.titleGu : videos.titleEn}
          </h1>
          <p className="text-xl text-temple-100">
            {language === 'gu' ? videos.descriptionGu : videos.descriptionEn}
          </p>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.videos.map((video) => (
              <div
                key={video.id}
                className="group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative h-64 bg-gradient-to-br from-temple-200 to-gold-200 dark:from-temple-800 dark:to-gold-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Play className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 transition-opacity mx-auto mb-2" />
                      <p className="text-white text-sm font-semibold">
                        {language === 'gu' ? 'ভিডিও' : 'Video'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-4">
                  <h3 className="font-semibold text-temple-700 dark:text-temple-300">
                    {language === 'gu' ? video.titleGu : video.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {language === 'gu' ? 'ક્લિક કરીને જુઓ' : 'Click to watch'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Sections */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center mb-12 text-temple-700 dark:text-temple-300">
            {language === 'gu' ? 'વીડિયો કેટેગરી' : 'Video Categories'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                titleGu: 'ઉત્સવ અને ઉજવણી',
                titleEn: 'Festivals & Celebrations',
                descGu: 'મંદિરમાં ઉજવાતા પર્વ અને ઉત્સવોની વીડિયો',
                descEn: 'Videos of festivals and celebrations at the temple',
                icon: '🎉',
              },
              {
                titleGu: 'સેવા અને પ્રવૃતિઓ',
                titleEn: 'Services & Activities',
                descGu: 'અન્નક્ષેત્ર, ગૌશાળા અને શૈક્ષણિક પ્રવૃતિઓ',
                descEn: 'Langar, gaushala and educational activities',
                icon: '🤝',
              },
              {
                titleGu: 'આધ્યાત્મિક ભજન',
                titleEn: 'Spiritual Bhajans',
                descGu: 'ધાર્મિક ભજન અને આરતી',
                descEn: 'Religious bhajans and aarti',
                icon: '🎵',
              },
            ].map((category, idx) => (
              <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl p-8 card-shadow">
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="heading-3 mb-3 text-temple-700 dark:text-temple-300">
                  {language === 'gu' ? category.titleGu : category.titleEn}
                </h3>
                <p className="text-slate-700 dark:text-slate-300">
                  {language === 'gu' ? category.descGu : category.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Migration Note */}
      <section className="py-16 bg-blue-50 dark:bg-blue-950 border-t border-blue-200 dark:border-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-6 border border-blue-300 dark:border-blue-700">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
              {language === 'gu' ? '🎥 વીડિયો અપલોડ' : '🎥 Video Upload'}
            </h3>
            <p className="text-blue-800 dark:text-blue-200 text-sm">
              {language === 'gu'
                ? 'આ વીડિયો સેક્શન હાલમાં પ્લેસહોલ્ડર છે. તમે YouTube અથવા અન્ય વીડિયો લિંક અપલોડ કરી શકો છો.'
                : 'This video section currently shows placeholders. You can add YouTube or other video links.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
