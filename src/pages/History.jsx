import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function History() {
  const { language } = useLanguage();
  const { history } = content;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-temple-600 to-temple-800 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-1 mb-4">
            {language === 'gu' ? history.titleGu : history.titleEn}
          </h1>
          <p className="text-xl text-temple-100">
            {language === 'gu'
              ? 'પાંચસો વર્ષનો આધ્યાત્મિક વારસો'
              : '500 years of spiritual heritage'}
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose dark:prose-invert max-w-none">
            <div className="bg-temple-50 dark:bg-temple-900 rounded-xl p-8 md:p-12">
              <div className="h-80 bg-gradient-to-br from-temple-200 to-gold-200 dark:from-temple-800 dark:to-gold-800 rounded-lg mb-8 flex items-center justify-center">
                <div className="text-6xl">🏛️</div>
              </div>

              <div className="space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
                {(language === 'gu' ? history.contentGu : history.contentEn)
                  .split('\n\n')
                  .map((paragraph, idx) => (
                    <p key={idx} className="text-lg">
                      {paragraph}
                    </p>
                  ))}
              </div>
            </div>
          </div>

          {/* Key Facts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8">
              <h3 className="heading-3 mb-4 text-temple-700 dark:text-temple-300">
                {language === 'gu' ? 'મુખ્ય તથ્યો' : 'Key Facts'}
              </h3>
              <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                <li className="flex items-start">
                  <span className="text-temple-600 dark:text-temple-400 mr-3">✓</span>
                  <span>{language === 'gu' ? 'પાંચસો વર્ષનો ઇતિહાસ' : '500 years of history'}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-temple-600 dark:text-temple-400 mr-3">✓</span>
                  <span>{language === 'gu' ? 'શ્રીમદ્ભકરાચાર્ય પરંપરા' : 'Shrimad Bhakara Charya tradition'}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-temple-600 dark:text-temple-400 mr-3">✓</span>
                  <span>{language === 'gu' ? 'ઉમઈ નદીના તીરે' : 'On the banks of Umai River'}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-temple-600 dark:text-temple-400 mr-3">✓</span>
                  <span>{language === 'gu' ? 'અનન્ય આર્કિટેક્ચર' : 'Unique architecture'}</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8">
              <h3 className="heading-3 mb-4 text-temple-700 dark:text-temple-300">
                {language === 'gu' ? 'મંદિર સુવિધાઓ' : 'Temple Facilities'}
              </h3>
              <ul className="space-y-3 text-slate-700 dark:text-slate-300">
                <li className="flex items-start">
                  <span className="text-temple-600 dark:text-temple-400 mr-3">🙏</span>
                  <span>{language === 'gu' ? 'મુખ્ય મંદિર' : 'Main Temple'}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-temple-600 dark:text-temple-400 mr-3">🍛</span>
                  <span>{language === 'gu' ? 'અન્નક્ષેત્ર (ભંડાર)' : 'Langar (Bhandar)'}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-temple-600 dark:text-temple-400 mr-3">🐄</span>
                  <span>{language === 'gu' ? 'ગૌશાળા' : 'Gaushala'}</span>
                </li>
                <li className="flex items-start">
                  <span className="text-temple-600 dark:text-temple-400 mr-3">🏠</span>
                  <span>{language === 'gu' ? 'યાત્રી નિવાસ' : 'Pilgrim Accommodation'}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
