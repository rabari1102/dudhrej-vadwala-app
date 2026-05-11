import React, { useState } from 'react';
import { Heart, MessageCircle, Copy, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Donate() {
  const { language, t } = useLanguage();
  const { donation, contact } = content;
  const [copied, setCopied] = useState(null);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const whatsappMessage = language === 'gu'
    ? 'નમસ્તે, મને દાન કરવું છે'
    : 'Hello, I want to make a donation';

  const whatsappLink = `https://wa.me/919687921008?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-temple-600 to-temple-800 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="w-16 h-16 mx-auto mb-6 text-gold-300" />
          <h1 className="heading-1 mb-4">
            {language === 'gu' ? donation.titleGu : donation.titleEn}
          </h1>
          <p className="text-xl text-temple-100">
            {language === 'gu' ? donation.descriptionGu : donation.descriptionEn}
          </p>
        </div>
      </section>

      {/* Donation Categories */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center mb-12 text-temple-700 dark:text-temple-300">
            {language === 'gu' ? 'દાન કેટેગરી' : 'Donation Categories'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {donation.categories.map((category, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-temple-50 to-gold-50 dark:from-temple-900 dark:to-gold-900 rounded-xl p-8 border-2 border-temple-200 dark:border-temple-700 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <Heart className="w-8 h-8 text-temple-600 dark:text-temple-400" />
                  <span className="bg-temple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {language === 'gu' ? 'દાન કરો' : 'Donate'}
                  </span>
                </div>

                <h3 className="heading-3 mb-3 text-temple-700 dark:text-temple-300">
                  {language === 'gu' ? category.titleGu : category.titleEn}
                </h3>

                <p className="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed">
                  {language === 'gu' ? category.descriptionGu : category.descriptionEn}
                </p>

                <button className="btn-primary w-full">
                  {language === 'gu' ? 'આ માટે દાન કરો' : 'Donate for this'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Methods */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center mb-12 text-temple-700 dark:text-temple-300">
            {language === 'gu' ? 'દાન કરવાની રીતો' : 'Ways to Donate'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* WhatsApp */}
            <div className="bg-white dark:bg-slate-900 rounded-xl p-8 card-shadow">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg mb-4">
                <MessageCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="heading-3 mb-3 text-slate-900 dark:text-white">
                {language === 'gu' ? 'WhatsApp' : 'WhatsApp'}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                {language === 'gu'
                  ? 'WhatsApp પર આપણો સંપર્ક કરો અને દાન કરવા વિશે જાણો'
                  : 'Contact us on WhatsApp to learn about donations'}
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full inline-flex items-center justify-center"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                {language === 'gu' ? 'WhatsApp પર ચેટ કરો' : 'Chat on WhatsApp'}
              </a>
            </div>

            {/* Direct Contact */}
            <div className="bg-white dark:bg-slate-900 rounded-xl p-8 card-shadow">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg mb-4">
                <Heart className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="heading-3 mb-3 text-slate-900 dark:text-white">
                {language === 'gu' ? 'સીધો સંપર્ક' : 'Direct Contact'}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                {language === 'gu'
                  ? 'ફોન અથવા ઈમેલ દ્વારા આપણો સંપર્ક કરો'
                  : 'Contact us by phone or email'}
              </p>
              <a
                href="/contact"
                className="btn-primary w-full"
              >
                {language === 'gu' ? 'સંપર્ક ફોર્મ' : 'Contact Form'}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details */}
      <section className="py-16 md:py-24 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center mb-12 text-temple-700 dark:text-temple-300">
            {language === 'gu' ? 'સંપર્ક વિગતો' : 'Contact Details'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Phone Numbers */}
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8">
              <h3 className="heading-3 mb-6 text-temple-700 dark:text-temple-300">
                {language === 'gu' ? 'ફોન નંબર' : 'Phone Numbers'}
              </h3>
              <div className="space-y-4">
                {[contact.phone1, contact.phone2].map((phone, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-lg">
                    <span className="font-semibold text-slate-900 dark:text-white">{phone}</span>
                    <button
                      onClick={() => copyToClipboard(phone, `phone${idx}`)}
                      className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    >
                      {copied === `phone${idx}` ? (
                        <Check className="w-5 h-5 text-green-600" />
                      ) : (
                        <Copy className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Email */}
            <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8">
              <h3 className="heading-3 mb-6 text-temple-700 dark:text-temple-300">
                {language === 'gu' ? 'ઈમેલ' : 'Email'}
              </h3>
              <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-lg">
                <span className="font-semibold text-slate-900 dark:text-white text-sm break-all">{contact.email}</span>
                <button
                  onClick={() => copyToClipboard(contact.email, 'email')}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors flex-shrink-0 ml-2"
                >
                  {copied === 'email' ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <Copy className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-temple-600 to-temple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center mb-12">
            {language === 'gu' ? 'આપનો દાન કેવી રીતે મદદ કરે છે' : 'How Your Donation Helps'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                titleGu: '₹100',
                titleEn: '₹100',
                descGu: 'એક વ્યક્તિને ભોજન આપે છે',
                descEn: 'Feeds one person',
              },
              {
                titleGu: '₹500',
                titleEn: '₹500',
                descGu: 'પાંચ લોકોને ભોજન આપે છે',
                descEn: 'Feeds five people',
              },
              {
                titleGu: '₹1000',
                titleEn: '₹1000',
                descGu: 'દશ લોકોને ભોજન આપે છે',
                descEn: 'Feeds ten people',
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-white bg-opacity-10 rounded-xl p-8 text-center">
                <div className="text-4xl font-bold mb-2">{item.titleGu}</div>
                <p className="text-temple-100">
                  {language === 'gu' ? item.descGu : item.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
