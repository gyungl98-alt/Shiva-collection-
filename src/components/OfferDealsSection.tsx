import React from 'react';
import { useStore } from '../context/StoreContext';
import { Flame, MessageCircle, Eye, Tag, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export const OfferDealsSection: React.FC = () => {
  const { products, language, t, setSelectedProduct, getWhatsAppProductInquiryUrl, requestAddProduct, isAdmin } = useStore();

  // Find all products marked as offer deals or sale items
  const offerDeals = products.filter((p) => p.isOfferDeal);

  if (offerDeals.length === 0) return null;

  return (
    <section id="deals-section" className="bg-stone-900 text-stone-100 py-16 my-8 border-y border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-stone-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-semibold rounded-md uppercase tracking-wider mb-2">
              <Flame className="w-3.5 h-3.5" />
              <span>{t('dealsBadge')}</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              {t('dealsHeading')}
            </h2>
            <p className="text-stone-400 text-sm mt-1 max-w-xl">
              {t('dealsSub')}
            </p>
          </div>

          {isAdmin && (
            <button
              onClick={requestAddProduct}
              className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer self-start md:self-auto"
            >
              + Add Another Deal
            </button>
          )}
        </div>

        {/* Deals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {offerDeals.map((product) => {
            const savings = product.originalPrice - product.salePrice;
            const discountPercent = Math.round((savings / product.originalPrice) * 100);
            const inquiryUrl = getWhatsAppProductInquiryUrl(product);

            return (
              <div
                key={product.id}
                className="bg-stone-800/80 rounded-xl border border-stone-700/80 overflow-hidden flex flex-col justify-between hover:border-amber-500/60 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] bg-stone-800 overflow-hidden">
                  <ImageWithFallback
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover brightness-90 hover:scale-105 transition-transform duration-500"
                    fallbackTitle={product.name}
                    fallbackCategory="Clearance Deal"
                  />
                  {discountPercent > 0 && (
                    <div className="absolute top-3 left-3 bg-red-600 text-white font-mono text-xs font-bold px-2.5 py-1 rounded shadow">
                      {discountPercent}% OFF DEAL
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 bg-stone-900/90 text-amber-300 text-[11px] font-medium px-2 py-0.5 rounded border border-amber-500/30">
                    Sizes: {product.sizes.join(', ')}
                  </div>
                </div>

                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[11px] text-stone-400 font-semibold block mb-1">
                      {product.category}
                    </span>

                    <h3 className="font-display text-lg font-bold text-white line-clamp-1">
                      {language === 'hi' ? product.nameHi || product.name : product.name}
                    </h3>

                    <p className="text-stone-300 text-xs line-clamp-2 mt-2 leading-relaxed">
                      {language === 'hi' ? product.descriptionHi || product.description : product.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-700/80">
                    <div className="flex items-baseline justify-between mb-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-amber-400 font-mono tabular-nums">
                          ₹{product.salePrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-xs text-stone-400 line-through font-mono tabular-nums">
                          ₹{product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-xs text-emerald-400 font-medium">
                        Save ₹{savings.toLocaleString('en-IN')}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="py-2.5 px-3 bg-stone-700 hover:bg-stone-600 text-stone-100 text-xs font-semibold rounded-lg transition-colors cursor-pointer text-center"
                      >
                        View Garment
                      </button>

                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{t('askOnWhatsapp')}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
