import React from 'react';
import { useStore } from '../context/StoreContext';
import { Globe, PlusCircle, MessageCircle, Flame, Plus, ShieldCheck, LogOut, UserCheck } from 'lucide-react';
import { ShivaLogo } from './ShivaLogo';
import { AUTHORIZED_ADMIN_EMAIL } from '../types';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    isAdmin,
    adminEmail,
    requestAddProduct,
    logoutAdmin,
    setIsAdminLoginModalOpen,
    setIsCommunityPostModalOpen,
    getWhatsAppGeneralContactUrl
  } = useStore();

  const handleNavClick = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200 transition-colors">
      {/* Top Banner Notice */}
      <div className="bg-stone-900 text-stone-200 text-xs py-1.5 px-4 text-center tracking-wide flex items-center justify-center gap-2">
        <span>
          {language === 'hi'
            ? '✨ शिवा कलेक्शन · ग्राहक अपनी ड्रेस ३० दिन के लिए शेयर कर सकते हैं · व्हाट्सएप पर सीधा संपर्क'
            : '✨ Shiva Collection · Customers can share dress styles for 30 days · Direct WhatsApp inquiry'}
        </span>
      </div>

      {/* Main 3-Zone Bar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 min-h-16 py-2 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Stylish Shiva Collection Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group hover:opacity-95 transition-opacity"
        >
          <ShivaLogo variant="dark" />
        </a>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700">
          <button
            onClick={() => handleNavClick('products-section')}
            className="hover:text-stone-950 transition-colors cursor-pointer"
          >
            {t('navProducts')}
          </button>
          <button
            onClick={() => handleNavClick('deals-section')}
            className="text-amber-800 hover:text-amber-950 font-semibold transition-colors cursor-pointer flex items-center gap-1"
          >
            <Flame className="w-3.5 h-3.5 text-red-600" />
            <span>{t('navDeals')}</span>
          </button>
          <button
            onClick={() => handleNavClick('community-section')}
            className="hover:text-stone-950 transition-colors cursor-pointer"
          >
            {t('navCommunity')}
          </button>
          <button
            onClick={() => handleNavClick('tookit-section')}
            className="hover:text-stone-950 transition-colors cursor-pointer"
          >
            {t('navTools')}
          </button>
          <button
            onClick={() => handleNavClick('about-contact-section')}
            className="hover:text-stone-950 transition-colors cursor-pointer"
          >
            {t('navContact')}
          </button>
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
          {/* Admin Status Pill / Login */}
          {isAdmin ? (
            <div className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 bg-amber-500/10 border border-amber-500/30 rounded-lg text-[11px] text-amber-900 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="font-mono hidden md:inline">{AUTHORIZED_ADMIN_EMAIL}</span>
              <span className="hidden sm:inline md:hidden">Admin</span>
              <button
                onClick={logoutAdmin}
                className="ml-0.5 sm:ml-1 p-0.5 text-stone-400 hover:text-rose-600 rounded transition-colors cursor-pointer"
                title="Logout Admin"
              >
                <LogOut className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsAdminLoginModalOpen(true)}
              className="inline-flex items-center gap-1 text-xs text-stone-600 hover:text-stone-900 px-1.5 sm:px-2 py-1 rounded border border-stone-200 sm:border-0 cursor-pointer"
              title="Admin Login (govindprabhakar0@gmail.com)"
            >
              <ShieldCheck className="w-3.5 h-3.5 sm:hidden text-amber-700" />
              <span className="hidden sm:inline">Admin Login</span>
            </button>
          )}

          {/* Add Product Button (Strictly visible to verified admin govindprabhakar0@gmail.com) */}
          {isAdmin && (
            <button
              onClick={requestAddProduct}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
              title="List New Garment (govindprabhakar0@gmail.com only)"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('addProductBtn')}</span>
              <span className="sm:hidden">Add</span>
            </button>
          )}

          {/* Post Dress Button (Customer 30-Day Post for everyone) */}
          <button
            onClick={() => setIsCommunityPostModalOpen(true)}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-semibold rounded-lg shadow-sm transition-colors cursor-pointer"
            title="Post a Dress Style for 30 Days"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>{t('postDressBtn')}</span>
          </button>

          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="flex items-center gap-1 px-1.5 sm:px-2.5 py-1.5 text-xs font-semibold text-stone-700 hover:text-stone-950 hover:bg-stone-200/60 rounded-md transition-colors cursor-pointer border border-stone-200"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-stone-500" />
            <span>{language === 'en' ? 'हिन्दी' : 'EN'}</span>
          </button>

          {/* Direct WhatsApp Contact Icon */}
          <a
            href={getWhatsAppGeneralContactUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex p-2 text-emerald-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-md transition-colors"
            title="Chat with Shiva Collection on WhatsApp"
            aria-label="Chat with Shiva Collection on WhatsApp"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
          </a>
        </div>
      </div>
    </header>
  );
};

