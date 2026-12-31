import React from 'react';
import { useStore } from '../context/StoreContext';
import { ExternalLink, Calculator, Percent, Sparkles, Ruler } from 'lucide-react';

export const TookitSection: React.FC = () => {
  const { language, t } = useStore();

  return (
    <section id="tookit-section" className="bg-stone-50 py-16 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950 rounded-2xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          {/* Subtle background embellishment */}
          <div className="absolute right-0 top-0 -mt-12 -mr-12 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-semibold rounded-md uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Smart Shopping Utility</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
              {t('tookitTitle')}
            </h2>

            <p className="text-stone-300 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl">
              {language === 'hi'
                ? 'Tookit.in पर उपलब्ध निःशुल्क ऑनलाइन टूल्स की मदद से खरीदारी को और आसान बनाएं। कपड़ों के साइज़ कन्वर्ज़न, डिस्काउंट व जीएसटी कैलकुलेटर और शॉपिंग बजट प्लानर जैसे उपयोगी टूल्स का उपयोग करें।'
                : 'Power your fashion shopping with smart, free utility tools from Tookit.in. Calculate precise garment size conversions, calculate exact GST & clearance discounts, and plan your seasonal wardrobe budget.'}
            </p>

            {/* 3 Tool Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Ruler className="w-5 h-5 text-amber-400 mb-2" />
                <h3 className="text-xs font-bold text-white mb-1">Garment Size Converter</h3>
                <p className="text-[11px] text-stone-400">
                  Easily translate Indian, US, UK, and European sizing charts before ordering.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Percent className="w-5 h-5 text-amber-400 mb-2" />
                <h3 className="text-xs font-bold text-white mb-1">Discount & GST Calculator</h3>
                <p className="text-[11px] text-stone-400">
                  Calculate net payable prices and tax breakdown on clearance sale items.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <Calculator className="w-5 h-5 text-amber-400 mb-2" />
                <h3 className="text-xs font-bold text-white mb-1">Wardrobe Budget Planner</h3>
                <p className="text-[11px] text-stone-400">
                  Organize your festive and family shopping lists efficiently within your target budget.
                </p>
              </div>
            </div>

            {/* Action CTA */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://tookit.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 text-sm font-semibold rounded-lg shadow-lg hover:shadow-amber-500/20 transition-all cursor-pointer"
              >
                <span>{t('exploreTookit')}</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <span className="text-xs text-stone-400">
                Opens Tookit.in tools in a secure new tab
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
