import React, { useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductCategory, StoreProduct } from '../types';
import { Search, PlusCircle, MessageCircle, Star, Flame, Eye, Trash2 } from 'lucide-react';
import { ImageWithFallback } from './ImageWithFallback';

export const StoreProductCatalog: React.FC = () => {
  const {
    products,
    language,
    t,
    isAdmin,
    requestAddProduct,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    setSelectedProduct,
    setIsAddProductModalOpen,
    toggleBannerFeatured,
    toggleOfferDeal,
    deleteProduct,
    getWhatsAppProductInquiryUrl,
    getWhatsAppGeneralContactUrl
  } = useStore();

  const categories: { key: ProductCategory; labelEn: string; labelHi: string }[] = [
    { key: 'All', labelEn: 'All Styles', labelHi: 'सभी स्टाइल' },
    { key: 'Traditional', labelEn: 'Traditional', labelHi: 'पारंपरिक' },
    { key: 'Party Wear', labelEn: 'Party Wear', labelHi: 'पार्टी वियर' },
    { key: 'Casual', labelEn: 'Casual', labelHi: 'कैजुअल' },
    { key: 'Festive', labelEn: 'Festive', labelHi: 'फेस्टिव' },
    { key: 'Streetwear', labelEn: 'Streetwear', labelHi: 'स्ट्रीटवियर' },
    { key: 'Formal', labelEn: 'Formal', labelHi: 'फॉर्मल' }
  ];

  // Exclude items specifically flagged as clearance offer deals from regular catalog (they appear in Deals section)
  const regularProducts = useMemo(() => {
    return products.filter((p) => !p.isOfferDeal);
  }, [products]);

  // Compute product count per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: regularProducts.length };
    regularProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [regularProducts]);

  // Filter based on search & category
  const filteredProducts = useMemo(() => {
    return regularProducts.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = product.name.toLowerCase().includes(q);
        const matchDesc = product.description.toLowerCase().includes(q);
        const matchCat = product.category.toLowerCase().includes(q);
        const matchHi = product.nameHi?.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchCat && !matchHi) return false;
      }
      return true;
    });
  }, [regularProducts, selectedCategory, searchQuery]);

  return (
    <section id="products-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-stone-200">
        <div>
          <span className="text-xs font-semibold tracking-wider text-amber-700 uppercase">
            {language === 'hi' ? 'दुकान का संग्रह' : 'Curated In-Stock Collection'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 tracking-tight mt-1">
            {language === 'hi' ? 'स्टोर के परिधान व कपड़े' : 'Boutique Apparel & Ready Stock'}
          </h2>
          <p className="text-stone-500 text-sm mt-1 max-w-xl">
            {language === 'hi'
              ? 'हमारे बुटीक में उपलब्ध नए और ट्रेंडी कपड़े। किसी भी परिधान के लिए सीधे व्हाट्सएप पर पूछें।'
              : 'Authentic Indian textiles and ready-to-wear clothing curated by our boutique. Inquire directly on WhatsApp.'}
          </p>
        </div>

        {/* Action Controls: Search & Owner "+ Add Product" */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full pl-9 pr-4 py-2.5 text-xs bg-white border border-stone-200 rounded-lg text-stone-800 focus:outline-none focus:border-stone-900"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs font-bold"
              >
                ×
              </button>
            )}
          </div>

          {/* Owner Add Product Button (Admin Only) */}
          {isAdmin && (
            <button
              onClick={requestAddProduct}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-stone-950 hover:bg-stone-800 text-white text-xs font-semibold rounded-lg shadow-sm transition-all cursor-pointer whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('addProductBtn')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Buttons (Traditional, Party Wear, Casual, etc.) */}
      <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            const count = categoryCounts[cat.key] || 0;
            const label = language === 'hi' ? cat.labelHi : cat.labelEn;

            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-all cursor-pointer border flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-stone-950 text-white border-stone-950 shadow-sm'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400 hover:bg-stone-50'
                }`}
              >
                <span>{label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono tabular-nums ${
                    isSelected
                      ? 'bg-amber-400 text-stone-950 font-bold'
                      : 'bg-stone-100 text-stone-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {selectedCategory !== 'All' && (
          <div className="flex items-center gap-2 text-xs text-stone-500 shrink-0">
            <span>Filtering: <strong className="text-stone-900">{selectedCategory}</strong></span>
            <button
              onClick={() => setSelectedCategory('All')}
              className="text-amber-800 hover:underline font-semibold cursor-pointer"
            >
              Reset
            </button>
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-xl border border-stone-200 max-w-md mx-auto p-8 shadow-sm">
          <p className="font-semibold text-stone-800 text-sm">
            {regularProducts.length === 0
              ? language === 'hi' ? 'नया कलेक्शन जल्द आ रहा है' : 'New collection coming soon'
              : language === 'hi' ? 'इस कैटेगरी में कोई कपड़ा नहीं मिला' : 'No garments found in this category'}
          </p>
          <p className="text-xs text-stone-500 mt-1">
            {regularProducts.length === 0
              ? language === 'hi'
                ? 'उपलब्ध स्टॉक के बारे में जानने के लिए व्हाट्सएप पर सीधे संपर्क करें।'
                : 'Inquire on WhatsApp for our latest in-store arrivals.'
              : language === 'hi'
                ? 'कृपया कोई दूसरी कैटेगरी या खोज शब्द आज़माएं।'
                : 'Try selecting another category or clearing your search.'}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            {isAdmin ? (
              <button
                onClick={requestAddProduct}
                className="px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg hover:bg-stone-800 cursor-pointer"
              >
                {t('addProductBtn')}
              </button>
            ) : (
              <a
                href={getWhatsAppGeneralContactUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{t('askOnWhatsapp')}</span>
              </a>
            )}
          </div>
        </div>
      ) : (
        /* Product Cards Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const inquiryUrl = getWhatsAppProductInquiryUrl(product);

            return (
              <div
                key={product.id}
                className="group relative bg-white rounded-xl border border-stone-200 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Photo */}
                <div
                  className="relative aspect-[4/5] bg-stone-100 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedProduct(product)}
                >
                  <ImageWithFallback
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    fallbackTitle={product.name}
                    fallbackCategory={product.category}
                  />

                  {/* Owner Controls Overlay (Strictly visible to authorized admin govindprabhakar0@gmail.com) */}
                  {isAdmin && (
                    <div className="absolute top-2 right-2 flex items-center gap-1 bg-white/95 backdrop-blur-sm p-1 rounded-lg border border-stone-200 shadow-sm opacity-90 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBannerFeatured(product.id);
                        }}
                        className={`p-1.5 rounded transition-colors ${
                          product.isBannerFeatured
                            ? 'bg-amber-100 text-amber-700'
                            : 'text-stone-400 hover:text-amber-600'
                        }`}
                        title={product.isBannerFeatured ? 'Featured on Top Banner' : 'Pin to Top Banner'}
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleOfferDeal(product.id);
                        }}
                        className="p-1.5 text-stone-400 hover:text-red-600 rounded transition-colors"
                        title="Move to Clearance / Offer Deals section"
                      >
                        <Flame className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (confirm(`Delete "${product.name}" from Shiva Collection?\nOnly authorized admin govindprabhakar0@gmail.com can perform this.`)) {
                            deleteProduct(product.id);
                          }
                        }}
                        className="p-1.5 text-stone-400 hover:text-rose-600 rounded transition-colors"
                        title="Delete Product (Admin Only)"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {product.isBannerFeatured && (
                    <span className="absolute bottom-2 left-2 bg-amber-500 text-stone-950 font-bold text-[10px] px-2 py-0.5 rounded shadow">
                      Banner Featured
                    </span>
                  )}
                </div>

                {/* Card Details */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium mb-1">
                      <span>{product.category}</span>
                      <span>Sizes: {product.sizes.join(', ')}</span>
                    </div>

                    <h3
                      onClick={() => setSelectedProduct(product)}
                      className="font-display text-sm font-bold text-stone-900 hover:text-amber-800 transition-colors cursor-pointer leading-snug line-clamp-2"
                    >
                      {language === 'hi' ? product.nameHi || product.name : product.name}
                    </h3>

                    <p className="text-xs text-stone-600 mt-1 line-clamp-2 leading-relaxed">
                      {language === 'hi' ? product.descriptionHi || product.description : product.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-bold text-stone-950 font-mono tabular-nums">
                          ₹{product.salePrice.toLocaleString('en-IN')}
                        </span>
                        {product.originalPrice > product.salePrice && (
                          <span className="text-xs text-stone-400 line-through font-mono tabular-nums">
                            ₹{product.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Ask on WhatsApp button */}
                    <a
                      href={inquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t('askOnWhatsapp')}</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
