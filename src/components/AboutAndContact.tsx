import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';

export const AboutAndContact: React.FC = () => {
  const { storeInfo, language, t, getWhatsAppGeneralContactUrl } = useStore();
  const [activeTab, setActiveTab] = useState<'contact' | 'about'>('contact');

  return (
    <section id="about-contact-section" className="bg-white py-16 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <div className="inline-flex p-1 bg-stone-100 rounded-lg border border-stone-200">
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'contact'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {t('navContact')} & Location
            </button>
            <button
              onClick={() => setActiveTab('about')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                activeTab === 'about'
                  ? 'bg-white text-stone-900 shadow-sm'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              About Our Boutique
            </button>
          </div>
        </div>

        {/* Tab 1: Contact & Location */}
        {activeTab === 'contact' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-in fade-in duration-200">
            {/* Store Information Card */}
            <div className="bg-stone-50 p-6 sm:p-8 rounded-2xl border border-stone-200 space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {t('storeLocationTitle')}
                </h3>
                <p className="text-stone-500 text-xs sm:text-sm mt-1">
                  Connect with us on WhatsApp for questions, visit our boutique, or explore local trends.
                </p>
              </div>

              {/* Notice that WhatsApp is for inquiries and chat */}
              <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200/80 text-xs text-emerald-900 flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>WhatsApp Helpline:</strong> We are always happy to answer your questions regarding fabrics, sizes, and styling. <em>(Note: WhatsApp is for direct inquiry and conversation; we do not process automated online orders).</em>
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-stone-900 font-semibold">Store Address:</strong>
                    <p className="text-stone-600">
                      {language === 'hi' ? storeInfo.addressHi : storeInfo.address}
                    </p>
                    <p className="text-stone-600 font-medium">{storeInfo.city}</p>
                    {(storeInfo.landmark || storeInfo.landmarkHi) && (
                      <p className="text-stone-500 text-xs mt-1">
                        <span className="font-semibold text-stone-700">
                          {language === 'hi' ? 'लैंडमार्क:' : 'Landmark:'}
                        </span>{' '}
                        {language === 'hi' ? (storeInfo.landmarkHi || storeInfo.landmark) : storeInfo.landmark}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-stone-900 font-semibold">{t('openingHoursLabel')}:</strong>
                    <p className="text-stone-600">
                      {language === 'hi' ? storeInfo.openingHoursHi : storeInfo.openingHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-stone-900 font-semibold">Phone Call:</strong>
                    <a href={`tel:${storeInfo.phone}`} className="text-amber-800 font-mono hover:underline">
                      {storeInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-stone-900 font-semibold">WhatsApp Chat:</strong>
                    <a
                      href={getWhatsAppGeneralContactUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-700 font-semibold hover:underline"
                    >
                      {storeInfo.displayWhatsapp} (Tap to Chat)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-stone-900 font-semibold">Email:</strong>
                    <a href={`mailto:${storeInfo.email}`} className="text-stone-600 hover:underline">
                      {storeInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200 flex flex-wrap gap-3">
                <a
                  href={getWhatsAppGeneralContactUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-2 shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t('contactStoreWhatsapp')}</span>
                </a>

                <a
                  href={storeInfo.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{t('directionsBtn')} on Google Maps</span>
                  <ExternalLink className="w-3 h-3 ml-1" />
                </a>
              </div>
            </div>

            {/* Interactive Map Visual */}
            <div className="bg-stone-100 rounded-2xl overflow-hidden border border-stone-200 h-full min-h-[380px] flex flex-col justify-between p-6 relative">
              <div className="space-y-2 z-10 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-stone-200 max-w-sm">
                <div className="flex items-center gap-2 text-xs font-bold text-stone-900">
                  <MapPin className="w-4 h-4 text-red-600 fill-red-600" />
                  <span>Shiva Collection Studio Landmark</span>
                </div>
                <p className="text-xs text-stone-600">
                  {language === 'hi'
                    ? `${storeInfo.landmarkHi || storeInfo.landmark}, ${storeInfo.addressHi}, ${storeInfo.city}`
                    : `${storeInfo.landmark}, ${storeInfo.address}, ${storeInfo.city}`}
                </p>
                <span className="text-[11px] text-emerald-700 font-semibold block">
                  Walk-ins Welcome · Try Outfits In Person
                </span>
              </div>

              {/* Decorative Map Grid */}
              <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
                <div className="w-full h-full bg-[radial-gradient(#444_1px,transparent_1px)] [background-size:16px_16px]" />
              </div>

              <div className="z-10 mt-auto pt-6">
                <div className="bg-white/95 p-4 rounded-xl border border-stone-200 text-xs text-stone-600 flex items-center justify-between">
                  <span>Open: <strong>10:30 AM – 9:30 PM</strong></span>
                  <a
                    href={storeInfo.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-800 font-semibold hover:underline flex items-center gap-1"
                  >
                    Open Google Maps
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: About Our Boutique */}
        {activeTab === 'about' && (
          <div className="max-w-3xl mx-auto space-y-6 text-xs sm:text-sm text-stone-700 animate-in fade-in duration-200">
            <div className="p-6 bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
              <span className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
                Authentic Craftsmanship · Local Passion
              </span>
              <h3 className="font-display text-2xl font-bold text-stone-900">
                Shiva Collection — Curated Fashion & Community Styles
              </h3>
              <p className="text-stone-600 leading-relaxed">
                Shiva Collection brings together authentic Indian textiles, traditional festive wear, and modern daily silhouettes. We curate handcrafted Chanderi silks, Sanganeri block prints, breathable French flax linens, and contemporary urban streetwear.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Managed directly by our store admin (<span className="font-mono text-amber-800 font-medium">govindprabhakar0@gmail.com</span>), this platform allows customers to vote on community styles, share outfit inspirations for 30 days, and connect directly with our local store via WhatsApp.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
