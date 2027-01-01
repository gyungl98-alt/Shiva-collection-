import React from 'react';
import { useStore } from '../context/StoreContext';
import { ExternalLink, MessageCircle } from 'lucide-react';
import { ShivaLogo } from './ShivaLogo';

export const Footer: React.FC = () => {
  const { storeInfo, language, t, getWhatsAppGeneralContactUrl } = useStore();

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-stone-800 text-xs">
          {/* Brand info with stylish logo */}
          <div className="space-y-3">
            <ShivaLogo variant="light" showTagline />
            <p className="text-stone-400 leading-relaxed max-w-xs mt-2">
              {language === 'hi' ? storeInfo.taglineHi : storeInfo.tagline}
            </p>
            <div className="text-[11px] text-stone-500">
              {storeInfo.address}, {storeInfo.city}
            </div>
            <div className="text-[11px] text-amber-500/80 font-mono">
              Admin: govindprabhakar0@gmail.com
            </div>
          </div>

          {/* Style Categories */}
          <div className="space-y-2">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Clothing Style Categories
            </h4>
            <ul className="space-y-1.5 text-stone-400">
              <li>
                <a href="#products-section" className="hover:text-white transition-colors">
                  Traditional Ethnic Wear
                </a>
              </li>
              <li>
                <a href="#products-section" className="hover:text-white transition-colors">
                  Glamorous Party Wear
                </a>
              </li>
              <li>
                <a href="#products-section" className="hover:text-white transition-colors">
                  Casual Daily Cotton & Linens
                </a>
              </li>
              <li>
                <a href="#products-section" className="hover:text-white transition-colors">
                  Oversized Urban Streetwear
                </a>
              </li>
            </ul>
          </div>

          {/* Smart Shopping & Tookit.in */}
          <div className="space-y-2">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Shopping Utility Partner
            </h4>
            <ul className="space-y-1.5 text-stone-400">
              <li>
                <a
                  href="https://tookit.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-400 transition-colors inline-flex items-center gap-1 text-stone-300 font-medium"
                >
                  <span>Tookit.in Smart Tools</span>
                  <ExternalLink className="w-3 h-3 text-stone-500" />
                </a>
              </li>
              <li>
                <a href="#tookit-section" className="hover:text-white transition-colors">
                  Size Sizing Converter
                </a>
              </li>
              <li>
                <a href="#tookit-section" className="hover:text-white transition-colors">
                  Wardrobe Budget Planner
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">
              Contact Store Directly
            </h4>
            <p className="text-stone-400 leading-relaxed">
              Have questions about an outfit or fabric? Chat with our boutique:
            </p>
            <a
              href={getWhatsAppGeneralContactUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 bg-emerald-700/90 hover:bg-emerald-600 text-white rounded-lg transition-colors font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{storeInfo.displayWhatsapp}</span>
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            © {new Date().getFullYear()} {storeInfo.name}. Local Indian Fashion Community.
          </div>

          <div className="flex items-center gap-4 text-stone-400">
            <span>Real styles, community loved</span>
            <span aria-hidden="true">·</span>
            <a href="#about-contact-section" className="hover:text-white">
              Location & Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
