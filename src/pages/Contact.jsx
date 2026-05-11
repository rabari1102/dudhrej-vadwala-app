import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { content } from '../data/content';

export default function Contact() {
  const { language, t } = useLanguage();
  const { contact, temple } = content;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-temple-600 to-temple-800 text-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="heading-1 mb-4">
            {language === 'gu' ? 'સંપર્ક કરો' : 'Contact Us'}
          </h1>
          <p className="text-xl text-temple-100">
            {language === 'gu'
              ? 'કોઈ પણ પ્રશ્ન અથવા સૂચનો માટે આપણો સંપર્ક કરો'
              : 'Get in touch with us for any questions or suggestions'}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <div className="bg-gradient-to-br from-temple-50 to-gold-50 dark:from-temple-900 dark:to-gold-900 rounded-xl p-8 border border-temple-200 dark:border-temple-700">
              <div className="flex items-center justify-center w-12 h-12 bg-temple-600 text-white rounded-lg mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="heading-3 mb-3 text-temple-700 dark:text-temple-300">
                {language === 'gu' ? 'ફોન' : 'Phone'}
              </h3>
              <div className="space-y-2">
                <p className="text-slate-700 dark:text-slate-300 font-semibold">{contact.phone1}</p>
                <p className="text-slate-700 dark:text-slate-300 font-semibold">{contact.phone2}</p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-temple-50 to-gold-50 dark:from-temple-900 dark:to-gold-900 rounded-xl p-8 border border-temple-200 dark:border-temple-700">
              <div className="flex items-center justify-center w-12 h-12 bg-temple-600 text-white rounded-lg mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="heading-3 mb-3 text-temple-700 dark:text-temple-300">
                {language === 'gu' ? 'ઈમેલ' : 'Email'}
              </h3>
              <a
                href={`mailto:${contact.email}`}
                className="text-slate-700 dark:text-slate-300 font-semibold hover:text-temple-600 dark:hover:text-temple-400 transition-colors break-all"
              >
                {contact.email}
              </a>
            </div>

            <div className="bg-gradient-to-br from-temple-50 to-gold-50 dark:from-temple-900 dark:to-gold-900 rounded-xl p-8 border border-temple-200 dark:border-temple-700">
              <div className="flex items-center justify-center w-12 h-12 bg-temple-600 text-white rounded-lg mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="heading-3 mb-3 text-temple-700 dark:text-temple-300">
                {language === 'gu' ? 'સરનામું' : 'Address'}
              </h3>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
                {temple.location}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="max-w-2xl mx-auto bg-slate-50 dark:bg-slate-800 rounded-xl p-8 md:p-12">
            <h2 className="heading-2 mb-8 text-temple-700 dark:text-temple-300">
              {language === 'gu' ? 'આપણને સંદેશ મોકલો' : 'Send us a Message'}
            </h2>

            {submitted ? (
              <div className="bg-green-100 dark:bg-green-900 border border-green-400 dark:border-green-700 rounded-lg p-6 text-center">
                <p className="text-green-800 dark:text-green-100 font-semibold">
                  {language === 'gu'
                    ? '✓ આપનો સંદેશ સફળતાપૂર્વક મોકલાયો'
                    : '✓ Your message has been sent successfully'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'gu' ? 'નામ' : 'Name'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={language === 'gu' ? 'આપનું નામ' : 'Your name'}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-temple-600"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'gu' ? 'ફોન નંબર' : 'Phone Number'}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={language === 'gu' ? 'આપનો ફોન નંબર' : 'Your phone number'}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-temple-600"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'gu' ? 'ઈમેલ' : 'Email'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={language === 'gu' ? 'આપનું ઈમેલ' : 'Your email'}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-temple-600"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {language === 'gu' ? 'સંદેશ' : 'Message'}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={language === 'gu' ? 'આપનો સંદેશ લખો' : 'Write your message'}
                    required
                    rows="6"
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-temple-600 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn-primary w-full inline-flex items-center justify-center text-lg py-4"
                >
                  <Send className="w-5 h-5 mr-2" />
                  {language === 'gu' ? 'મોકલો' : 'Send'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="heading-2 text-center mb-12 text-temple-700 dark:text-temple-300">
            {language === 'gu' ? 'આપણું સ્થાન' : 'Our Location'}
          </h2>

          <div className="bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 rounded-xl overflow-hidden shadow-lg h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-temple-600 dark:text-temple-400 mx-auto mb-4 opacity-50" />
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                {language === 'gu' ? 'નકશો આવશે' : 'Map will be displayed here'}
              </p>
              <p className="text-slate-500 dark:text-slate-500 text-sm mt-2">
                {temple.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-temple-600 to-temple-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="heading-2 mb-4">
            {language === 'gu' ? 'તાત્કાલિક સંપર્ક' : 'Quick Contact'}
          </h2>
          <p className="text-lg mb-8 text-temple-100">
            {language === 'gu'
              ? 'તાત્કાલિક સહાય માટે સીધો ફોન કરો'
              : 'Call directly for immediate assistance'}
          </p>
          <a
            href={`tel:${contact.phone1}`}
            className="btn-primary inline-flex items-center text-lg px-8 py-4"
          >
            <Phone className="w-5 h-5 mr-2" />
            {contact.phone1}
          </a>
        </div>
      </section>
    </div>
  );
}
