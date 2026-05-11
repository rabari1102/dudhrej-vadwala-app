import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Gallery() {
  const { language, t } = useLanguage();
  const { gallery } = content;
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-temple-600 to-temple-800 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-1 mb-4">
            {language === 'gu' ? gallery.titleGu : gallery.titleEn}
          </h1>
          <p className="text-xl text-temple-100">
            {language === 'gu' ? gallery.descriptionGu : gallery.descriptionEn}
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.images.map((image) => (
              <div
                key={image.id}
                onClick={() => setSelectedImage(image)}
                className="group cursor-pointer overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="h-64 bg-gradient-to-br from-temple-200 to-gold-200 dark:from-temple-800 dark:to-gold-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-5xl mb-2">📷</div>
                    <p className="text-slate-600 dark:text-slate-400 text-sm font-semibold">
                      {language === 'gu' ? image.titleGu : image.titleEn}
                    </p>
                  </div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-4">
                  <h3 className="font-semibold text-temple-700 dark:text-temple-300">
                    {language === 'gu' ? image.titleGu : image.titleEn}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {language === 'gu' ? 'ક્લિક કરીને જુઓ' : 'Click to view'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-xl max-w-2xl w-full overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-slate-200 dark:border-slate-700">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {language === 'gu' ? selectedImage.titleGu : selectedImage.titleEn}
              </h3>
              <button
                onClick={() => setSelectedImage(null)}
                className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="h-96 bg-gradient-to-br from-temple-200 to-gold-200 dark:from-temple-800 dark:to-gold-800 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📷</div>
                <p className="text-slate-600 dark:text-slate-400">
                  {language === 'gu' ? 'ઈમેજ પ્લેસહોલ્ડર' : 'Image Placeholder'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Migration Note */}
      <section className="py-16 bg-blue-50 dark:bg-blue-950 border-t border-blue-200 dark:border-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-100 dark:bg-blue-900 rounded-lg p-6 border border-blue-300 dark:border-blue-700">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
              {language === 'gu' ? '📸 ઈમેજ અપલોડ' : '📸 Image Upload'}
            </h3>
            <p className="text-blue-800 dark:text-blue-200 text-sm">
              {language === 'gu'
                ? 'આ ગેલેરી હાલમાં પ્લેસહોલ્ડર છે. તમે વાસ્તવિક ઈમેજ અપલોડ કરી શકો છો.'
                : 'This gallery currently shows placeholders. You can upload real images.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
